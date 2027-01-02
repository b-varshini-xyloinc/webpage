import { useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { SectionLayout, Copy, useStackedLayout } from "./SectionLayout.jsx";
import { Image } from "@react-three/drei";

import { robotImage } from "../../../common/BrandIcon.jsx";
import { industries } from "../../../../data/siteContent.js";
import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";

import {
    openSolution,
    openIndustry
} from "../../interactions/journeyNavigation.js";

function FooterLink({ children, x, y, onClick, heading }) {
    const stacked = useStackedLayout();
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        return () => {
            document.body.style.cursor = "";
        };
    }, []);

    return (
        <Copy
            x={x}
            y={y}
            left
            size={heading ? (stacked ? 1.23 : 1.65) : 0.76}
            width={stacked ? 7.95 : 10}
            color={hovered || heading ? "#67e8f9" : "#cbd5e1"}
            onPointerOver={event => {
                event.stopPropagation();
                setHovered(true);
                document.body.style.cursor = "pointer";
            }}

            onPointerOut={() => {
                setHovered(false);
                document.body.style.cursor = "";
            }}

            onClick={event => {
                event.stopPropagation();
                onClick?.();
            }}
        >
            {children}
        </Copy>
    );
}

export default function FooterUniverse({ travelToZ }) {
    const stacked = useStackedLayout();
    const { solutions } = useSolutions();

    const [visible, setVisible] = useState(false);

    useFrame(({ camera }) => {
        const z = camera.userData.pathZ ?? camera.position.z;
        const active = z < -400 && z > -445;

        if (active !== visible) {
            setVisible(active);
        }
    });

    if (!visible) return null;

    return (
        <SectionLayout id="footer">
            <group position={stacked ? [-8.6, 15, 0] : [-22, 9, 0]}>
                <Image
                    url={robotImage}
                    position={[stacked ? 1.1 : 1.55, -1.5, 0]}
                    scale={stacked ? [2.4, 3.6] : [3.4, 5.1]}
                    transparent
                    onClick={() => travelToZ(-100)}
                />
                <FooterLink heading x={stacked ? 2.5 : 3.5} y={0.1} onClick={() => travelToZ(-100)}>XYLO4AI</FooterLink>
                <Copy left x={stacked ? 2.5 : 3.5} y={-2} width={stacked ? 5.6 : 7.5} size={0.68} color="#81b5c8">Founder's AI Solutions</Copy>
                <Copy left y={-4.4} width={stacked ? 8.3 : 10} size={0.74} color="#b8c5d1">
                    Intelligence built for founders that drive revenue, reduce workload, and accelerate growth.
                </Copy>
                <FooterLink y={-10} onClick={() => { window.location.href = "mailto:xylo4ai@xyloinc.com"; }}>
                    Email Us
                </FooterLink>
                <FooterLink y={-11.8} onClick={() => travelToZ(-360)}>Contact Us</FooterLink>
            </group>

            <group position={stacked ? [0.8, 15, 0] : [-9, 9, 0]}>
                <Copy left y={0} size={1.05} color="#67e8f9">Solutions</Copy>
                {solutions.map((solution, index) => (
                    <FooterLink key={solution.id} y={-2.4 - index * 2.6} onClick={() => openSolution(solution.id)}>
                        {solution.name}
                    </FooterLink>
                ))}
            </group>

            <group position={stacked ? [-8.6, 0.5, 0] : [3, 9, 0]}>
                <Copy left y={0} size={1.05} color="#67e8f9">Industries</Copy>
                {industries.map(([name], index) => (
                    <FooterLink key={name} y={-2.4 - index * 1.7} onClick={() => openIndustry(name)}>
                        {name}
                    </FooterLink>
                ))}
            </group>

            <group position={stacked ? [0.8, 0.5, 0] : [13, 9, 0]}>
                <Copy left y={0} size={1.05} color="#67e8f9">Get Started</Copy>
                <FooterLink y={-2.4} onClick={() => window.dispatchEvent(new CustomEvent("ai-open-booking"))}>
                    Book Your Free Demo
                </FooterLink>
                <FooterLink y={-4.5} onClick={() => travelToZ(-360)}>Contact Us</FooterLink>
                <Image url="/images/footer-ai-badge.png" position={[1.7, -8.5, 0]} scale={stacked ? [3.8, 3.8] : [4.7, 4.7]} transparent />
                <Image url="/images/footer-support-badge.png" position={[stacked ? 6 : 7, -8.5, 0]} scale={stacked ? [3.8, 3.8] : [4.7, 4.7]} transparent />
            </group>
            <Copy y={stacked ? -12 : -7.5} width={stacked ? 17 : 38} size={0.7} color="#b8c5d1">
                &copy; 2026 XYLOINC Technology Pvt LTD. All rights reserved.
            </Copy>
            <Copy y={stacked ? -14.4 : -9.2} size={0.68} color="#81b5c8">Made with &hearts; by XYLOINC Team</Copy>
        </SectionLayout>
    );
}
