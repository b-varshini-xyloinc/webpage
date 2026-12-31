import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function ContactUniverse() {
    const previous = useRef(false);

    useFrame(({ camera }) => {
        const active =
            camera.position.z < -345 &&
            camera.position.z > -375;

        if (previous.current !== active) {
            previous.current = active;

            window.dispatchEvent(
                new CustomEvent("ai-contact-visibility", {
                    detail: active
                })
            );
        }
    });

    return null;
}