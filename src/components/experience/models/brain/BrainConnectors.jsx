import { Instances, Instance } from "@react-three/drei";

export default function BrainConnectors() {
    return (
        <Instances limit={40} range={40}>

            <boxGeometry args={[0.065, 0.26, 0.06]} />

            <meshStandardMaterial
                color="#c9a66b"
                metalness={0.9}
                roughness={0.25}
            />

            {[0, 1, 2, 3].map((side) => (
                <group
                    key={side}
                    rotation={[0, 0, side * Math.PI / 2]}
                >
                    {Array.from({ length: 10 }, (_, index) => (
                        <Instance
                            key={index}
                            position={[
                                -0.63 + index * 0.14,
                                0.85,
                                0.06
                            ]}
                        />
                    ))}
                </group>
            ))}

        </Instances>
    );
}