import { useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Linkedin, Mail, MessageCircle } from "lucide-react";

import { industries } from "../../../../data/siteContent.js";
import { useSolutions } from "../../../../providers/SolutionsProvider.jsx";

import BrandIcon from "../../../common/BrandIcon.jsx";

import "./FinalDestinations.css";
import {
    openSolution,
    openIndustry
} from "../../interactions/journeyNavigation.js";

export default function FooterUniverse({ travelToZ }) {
    const { solutions } = useSolutions();

    const [visible, setVisible] = useState(false);

    useFrame(({ camera }) => {
        const active =
            camera.position.z < -405;

        if (active !== visible) {
            setVisible(active);
        }
    });

    if (!visible) return null;

    return (
        <group position={[0, 0, -450]}>

            <Html
                fullscreen
                style={{ pointerEvents: "none" }}
            >
                <footer className="ai-final-footer">

                    <div className="ai-footer-grid">

                        <div>
                            <button
                                type="button"
                                className="ai-footer-brand"
                                onClick={() => travelToZ(-100)}
                            >
                                <BrandIcon />

                                <span>
                                    XYLO4AI
                                    <small>
                                        Founder’s AI Solutions
                                    </small>
                                </span>
                            </button>

                            <p>
                                Intelligence built for founders
                                that drive revenue, reduce
                                workload, and accelerate growth.
                            </p>

                            <div className="ai-footer-socials">

                                <button
                                    type="button"
                                    aria-label="LinkedIn"
                                    onClick={() => travelToZ(-360)}
                                >
                                    <Linkedin size={20} />
                                </button>

                                <a
                                    href="mailto:xylo4ai@xyloinc.com"
                                    aria-label="Email XYLO4AI"
                                >
                                    <Mail size={20} />
                                </a>

                                <button
                                    type="button"
                                    aria-label="Contact XYLO4AI"
                                    onClick={() => travelToZ(-360)}
                                >
                                    <MessageCircle size={20} />
                                </button>

                            </div>
                        </div>

                        <div>
                            <h3>Solutions</h3>

                            {solutions.map(solution => (
                                <button
                                    type="button"
                                    key={solution.id}
                                    onClick={() => openSolution(solution.id)}
                                >
                                    {solution.name}
                                </button>
                            ))}
                        </div>

                        <div>
                            <h3>Industries</h3>

                            {industries.map(([name]) => (
                                <button
                                    type="button"
                                    key={name}
onClick={() => openIndustry(name)}
                                    >
                                    {name}
                                </button>
                            ))}
                        </div>

                        <div>
                            <h3>Get Started</h3>

                            <a href="/request">
                                Book Your Free Demo
                            </a>

                            <button
                                type="button"
                                onClick={() => travelToZ(-360)}
                            >
                                Contact Us
                            </button>

                            <div className="ai-footer-badges">
                                <img
                                    src="/images/footer-ai-badge.png"
                                    alt="AI innovation badge"
                                />

                                <img
                                    src="/images/footer-support-badge.png"
                                    alt="Engineered by XYLOINC badge"
                                />
                            </div>
                        </div>

                    </div>

                    <div className="ai-footer-bottom">
                        <span>
                            © 2026 XYLOINC Technology Pvt LTD.
                            All rights reserved.
                        </span>

                        <span>
                            Made with ♥ by XYLOINC Team
                        </span>
                    </div>

                </footer>
            </Html>
        </group>
    );
}