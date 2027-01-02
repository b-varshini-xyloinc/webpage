import { useThree } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { destinations } from "../../interactions/journeyNavigation.js";

export function useStackedLayout() {
    return useThree(
        ({ size }) => size.width < size.height * 1.1
    );
}

export function SectionLayout({ id, children }) {
    const stacked = useStackedLayout();

    const stop = destinations.find(
        destination => destination.id === id
    );

    if (!stop) return null;

    // Upright factory environment

    if (id === "about") {
        return (
            <group
                position={[0, 0, stop.z]}
                rotation={[0, 0, 0]}
                scale={1}
            >
                {children}
            </group>
        );
    }

    // Preserve existing motherboard sections

    return (
        <group
            position={[0, -7.62, stop.z]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={stacked ? 1 : 0.4}
        >
            {children}
        </group>
    );
}

export function Copy({
    x = 0,
    y = 0,
    size = 0.8,
    width,
    left,
    color = "#e2e8f0",
    children,
    ...props
}) {
    return (
        <Text
            position={[x, y, 0]}
            fontSize={size}
            maxWidth={width}
            anchorX={left ? "left" : "center"}
            anchorY="top"
            textAlign={left ? "left" : "center"}
            lineHeight={1.32}
            color={color}
            material-depthTest={false}
            renderOrder={10}
            {...props}
        >
            {children}
        </Text>
    );
}

export function SectionHeading({ title, children }) {
    const stacked = useStackedLayout();

    return (
        <>
            <Copy
                y={stacked ? 15.6 : 12}
                size={stacked ? 1.35 : 1.8}
            >
                {title}
            </Copy>

            <Copy
                y={stacked ? 13 : 9.1}
                width={stacked ? 17 : 38}
                color="#b8c5d1"
            >
                {children}
            </Copy>
        </>
    );
}