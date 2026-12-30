import { Instances, Instance } from "@react-three/drei";

const buildings = Array.from(
    { length: 14 },
    (_, i) => ({
        x: -21 + i * 3.2,
        height: 4 + ((i * 7) % 9),
        width: 2 + (i % 3) * 0.3,
        z: -19 - (i % 3) * 2
    })
);

const windows = buildings.flatMap((building) =>
    Array.from(
        { length: Math.floor(building.height / 0.6) },
        (_, floor) =>
            [-0.55, 0, 0.55].map((x, column) => ({
                position: [
                    building.x + x,
                    -4.5 + floor * 0.6,
                    building.z + 1.01
                ],
                color:
                    (floor + column) % 3 === 0
                        ? "#fcd9a0"
                        : "#67a8d8"
            }))
    ).flat()
);

export default function CitySkyline() {
    return (
        <group>

            {/* Night sky */}
            <mesh position={[0, 5, -35]}>
                <planeGeometry args={[90, 45]} />
                <meshBasicMaterial color="#080f24" />
            </mesh>

            {/* Skyscrapers */}
            {buildings.map((building, index) => (
                <mesh
                    key={index}
                    position={[
                        building.x,
                        -5 + building.height / 2,
                        building.z
                    ]}
                >
                    <boxGeometry
                        args={[
                            building.width,
                            building.height,
                            2
                        ]}
                    />

                    <meshBasicMaterial
                        color={
                            index % 2 === 0
                                ? "#192b45"
                                : "#24364c"
                        }
                    />
                </mesh>
            ))}

            {/* Efficient illuminated windows */}
            <Instances
                limit={windows.length}
                frustumCulled={false}
                frames={1}
            >
                <planeGeometry args={[0.3, 0.32]} />
                <meshBasicMaterial color="#ffffff" />

                {windows.map((window, index) => (
                    <Instance
                        key={index}
                        position={window.position}
                        color={window.color}
                    />
                ))}
            </Instances>

        </group>
    );
}