import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import RobotHead from "./RobotHead.jsx";
import RobotBody from "./RobotBody.jsx";

export default function RobotPreview() {
    return (
        <div style={{ width: "100%", height: "280px" }}>
            <Canvas camera={{ position: [0, -1, 9], fov: 40 }}>

                <ambientLight intensity={0.5} />

                <directionalLight
                    position={[3, 4, 5]}
                    intensity={3}
                />

                <Environment preset="studio" />

                <RobotHead />
                <RobotBody />
                <OrbitControls
                    enablePan={false}
                    target={[0, -1, 0]}
                />
            </Canvas>
        </div>
    );
}