import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";

import {
    BufferGeometry,
    Float32BufferAttribute,
    Vector3,
    CatmullRomCurve3,
    TubeGeometry,
    Object3D,
    DoubleSide
} from "three";

import { createMetalTextures } from "./metalTextures.js";

function surfacePoint(u, v, direction, offset = 0) {
    const theta = u * Math.PI;
    const phi = v * Math.PI - Math.PI / 2;

    const x = Math.sin(theta) * Math.cos(phi);
    const y = Math.cos(theta);
    const z = Math.sin(theta) * Math.sin(phi);

    // Anatomical proportions

    const lower = 1 - Math.max(0, -y) * 0.28;

    const frontal = Math.exp(
        -((z - 0.65) ** 2 + y ** 2) * 4
    );

    const temporal = Math.exp(
        -((y + 0.45) ** 2 + z ** 2) * 5
    );

    // Irregular anatomical folds

    const warpY =
        y +
        Math.sin(z * 6 + x * 4) * 0.19;

    const warpZ =
        z +
        Math.cos(x * 5 + y * 6) * 0.16;

    const pattern =
        warpY * 17 +
        Math.sin(warpZ * 9) * 3 +
        Math.sin(x * 12 + warpZ * 4) * 2;

    const groove = Math.pow(
        (Math.cos(pattern) + 1) / 2,
        5
    );

    const secondary = Math.pow(
        (
            Math.sin(
                warpZ * 15 +
                Math.sin(warpY * 8) * 2
            ) + 1
        ) / 2,
        9
    );

    const blend = Math.min(1, x * 7);

    const contour =
        1 + blend * (
            0.12 -
            groove * 0.16 -
            secondary * 0.035 +
            frontal * 0.06 +
            temporal * 0.1
        );

    return new Vector3(
        direction * (
            0.035 +
            x * (2.45 * contour * lower + offset)
        ),

        y * (2.1 * contour + offset),

        z * (2.65 * contour + offset)
    );
}

export default function BrainPanels({ side }) {
    const direction = side === "left" ? -1 : 1;

    const signals = useRef(null);

    const dummy = useMemo(
        () => new Object3D(),
        []
    );

    const textures = useMemo(
        () => createMetalTextures(),
        []
    );

    const geometry = useMemo(() => {
        const vertices = [];
        const indices = [];
        const uv = [];

        const rows = 220;
        const columns = 220;

        for (let row = 0; row <= rows; row++) {
            for (
                let column = 0;
                column <= columns;
                column++
            ) {
                const u = row / rows;
                const v = column / columns;

                const point = surfacePoint(
                    u,
                    v,
                    direction
                );

                vertices.push(
                    point.x,
                    point.y,
                    point.z
                );

                uv.push(v, u);
            }
        }

        function triangle(a, b, c) {
            if (direction > 0) {
                indices.push(a, c, b);
            } else {
                indices.push(a, b, c);
            }
        }

        for (let row = 0; row < rows; row++) {
            for (
                let column = 0;
                column < columns;
                column++
            ) {
                const a =
                    row * (columns + 1) + column;

                const b = a + columns + 1;

                triangle(a, b, a + 1);
                triangle(b, b + 1, a + 1);
            }
        }

        // Closed inner hemisphere surface

        const boundary = [];

        for (let row = 0; row <= rows; row++) {
            boundary.push(
                surfacePoint(
                    row / rows,
                    0,
                    direction
                )
            );
        }

        for (let row = rows - 1; row > 0; row--) {
            boundary.push(
                surfacePoint(
                    row / rows,
                    1,
                    direction
                )
            );
        }

        const center = vertices.length / 3;

        vertices.push(direction * 0.035, 0, 0);
        uv.push(0.5, 0.5);

        const start = vertices.length / 3;

        boundary.forEach(point => {
            vertices.push(
                point.x,
                point.y,
                point.z
            );

            uv.push(
                point.z / 5.3 + 0.5,
                point.y / 4.2 + 0.5
            );
        });

        for (let i = 0; i < boundary.length; i++) {
            triangle(
                center,
                start + i,
                start + (i + 1) % boundary.length
            );
        }

        const geo = new BufferGeometry();

        geo.setAttribute(
            "position",
            new Float32BufferAttribute(vertices, 3)
        );

        geo.setAttribute(
            "uv",
            new Float32BufferAttribute(uv, 2)
        );

        geo.setIndex(indices);

        geo.computeVertexNormals();
        geo.computeBoundingBox();
        geo.computeBoundingSphere();

        return geo;
    }, [direction]);

    // Fine neural wiring

    const pathways = useMemo(() => {
        return Array.from({ length: 10 }, (_, index) => {
            const points = [];

            for (let i = 0; i <= 160; i++) {
                const t = i / 160;

                const u = 0.12 + t * 0.76;

                const v =
                    0.1 +
                    index * 0.085 +
                    Math.sin(t * 8 + index) * 0.025;

                points.push(
                    surfacePoint(
                        u,
                        v,
                        direction,
                        0.018
                    )
                );
            }

            const curve =
                new CatmullRomCurve3(points);

            return {
                curve,

                geometry: new TubeGeometry(
                    curve,
                    160,
                    0.009,
                    6,
                    false
                ),

                gold: index % 3 === 0
            };
        });
    }, [direction]);

    // Subtle animated neural signals

    useFrame(({ clock }) => {
        if (!signals.current) return;

        for (let i = 0; i < 20; i++) {
            const path =
                pathways[i % pathways.length];

            const progress =
                (
                    clock.elapsedTime * 0.15 +
                    i * 0.137
                ) % 1;

            path.curve.getPointAt(
                progress,
                dummy.position
            );

            dummy.updateMatrix();

            signals.current.setMatrixAt(
                i,
                dummy.matrix
            );
        }

        signals.current.instanceMatrix.needsUpdate =
            true;
    });

    useEffect(() => {
        return () => {
            geometry.dispose();

            pathways.forEach(path =>
                path.geometry.dispose()
            );

            textures.metalMap.dispose();
            textures.bumpMap.dispose();
        };
    }, [geometry, pathways, textures]);

    return (
        <group>

            {/* Anatomical metallic brain */}

            <mesh geometry={geometry}>
                <meshPhysicalMaterial
                    color="#c0c7ce"

                    map={textures.metalMap}
                    bumpMap={textures.bumpMap}
                    bumpScale={0.004}

                    metalness={0.72}
                    roughness={0.48}

                    clearcoat={0.05}
                    clearcoatRoughness={0.5}

                    envMapIntensity={0.85}
                    side={DoubleSide}
                />
            </mesh>

            {/* Fine integrated neural wiring */}

            {pathways.map((path, index) => (
                <mesh
                    key={index}
                    geometry={path.geometry}
                >
                    <meshStandardMaterial
                        color={
                            path.gold
                                ? "#b89b65"
                                : "#426b80"
                        }

                        metalness={0.8}
                        roughness={0.4}

                        emissive="#245566"
                        emissiveIntensity={
                            path.gold ? 0 : 0.18
                        }
                    />
                </mesh>
            ))}

            {/* Subtle AI electrical activity */}

            <instancedMesh
                ref={signals}
                args={[undefined, undefined, 20]}
                frustumCulled={false}
            >
                <sphereGeometry
                    args={[0.016, 8, 8]}
                />

                <meshBasicMaterial
                    color="#81cde0"
                />
            </instancedMesh>

        </group>
    );
}