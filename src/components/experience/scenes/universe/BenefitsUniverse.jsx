import { Billboard } from "@react-three/drei";

import {
    Copy,
    useStackedLayout
} from "./SectionLayout.jsx";

import { benefits } from "../../../../data/siteContent.js";

export default function BenefitsUniverse() {
    const stacked = useStackedLayout();

    return (
        <group>

            {/* Main floating heading */}

            <Billboard
                position={[0, stacked ? 9 : 8, -5]}
            >
                <Copy
                    size={stacked ? 1.2 : 1.65}
                    color="#dce5ed"
                >
                    What XYLO4AI Delivers
                </Copy>

                <Copy
                    y={-2}
                    size={0.7}
                    width={stacked ? 14 : 24}
                    color="#91a5b5"
                >
                    We design and deploy intelligent AI systems
                    that turn ideas into scalable, real-world products.
                </Copy>
            </Billboard>

            {/* Spatial benefit content */}

            {benefits.map((benefit, index) => {
                const side =
                    index % 2 === 0 ? -1 : 1;

                return (
                    <Billboard
                        key={benefit.title}
                        position={
                            stacked
                                ? [
                                    0,
                                    3.5 - index * 3.8,
                                    -3 - index * 0.6
                                ]
                                : [
                                    side * 7.5,
                                    index < 2 ? 2.5 : -3,
                                    index < 2 ? -4 : 1
                                ]
                        }
                    >
                        <Copy
                            size={stacked ? 0.95 : 1.15}
                            color="#dce5ed"
                        >
                            {benefit.title}
                        </Copy>

                        <Copy
                            y={-1.5}
                            size={stacked ? 0.6 : 0.7}
                            width={stacked ? 13 : 12}
                            color="#b8c5d1"
                        >
                            {benefit.text}
                        </Copy>
                    </Billboard>
                );
            })}

        </group>
    );
}