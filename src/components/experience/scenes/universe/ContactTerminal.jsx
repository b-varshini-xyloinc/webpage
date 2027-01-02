import { useState } from "react";
import { Html, Line, RoundedBox } from "@react-three/drei";
import { Copy } from "./SectionLayout.jsx";
import "./ContactTerminal.css";

const fields = [
    { name: "name", label: "Full name", y: 4.4, height: 2.25 },
    { name: "email", label: "Email address", y: 0.55, height: 2.25 },
    { name: "message", label: "Your message", y: -4, height: 3.65 }
];

// The transparent controls and the geometry share the same local coordinates.
const pixelsPerUnit = 20;

export default function ContactTerminal({
    contact, setContact, contactStatus, isSendingContact, submitContact, stacked
}) {
    const [focused, setFocused] = useState(null);
    const [hovered, setHovered] = useState(false);

    return (
        <group>
            {fields.map(({ name, label, y, height }) => {
                const active = focused === name;
                const lineY = y - height / 2;
                const rail = stacked ? 9.55 / 0.92 : 9.55 / 0.4 - 10;
                const color = active ? "#63e6ef" : "#387989";
                return (
                    <group key={name}>
                        <Copy left x={-8} y={y + height / 2 + 1.2} size={0.84}
                            color={active ? "#83e8ef" : "#c1d7e6"}>
                            {label}
                        </Copy>
                        <Line
                            points={[
                                [-8, lineY, 0], [8, lineY, 0],
                                [8.9, lineY + 0.9, 0], [rail, lineY + 0.9, 0]
                            ]}
                            color={color}
                            lineWidth={active ? 2 : 1.2}
                        />
                        <mesh position={[8, lineY, 0]}>
                            <cylinderGeometry args={[0.135, 0.16, 0.09, 20]} />
                            <meshBasicMaterial color={active ? "#7ff6ff" : "#be985c"} />
                        </mesh>
                    </group>
                );
            })}
            <RoundedBox args={[11, 2.2, 0.16]} position={[-2.5, -7.9, 0]} radius={0.075}>
                <meshStandardMaterial
                    color="#0c2836"
                    emissive="#07415a"
                    emissiveIntensity={hovered || focused === "submit" ? 1 : 0.35}
                />
            </RoundedBox>
            <Copy x={-2.5} y={-7.32} size={0.88}>
                {isSendingContact ? "Processing..." : "Submit Message  →"}
            </Copy>
            <Copy left x={-8} y={-9.65} size={0.74} width={16} color="#94e3eb">
                {contactStatus || "Connect with our AI team."}
            </Copy>

            <Html transform distanceFactor={400 / pixelsPerUnit} position={[0, 0, 0.04]} zIndexRange={[4, 1]}>
                <form
                    className="communication-terminal"
                    onSubmit={submitContact}
                    onBlur={() => setFocused(null)}
                    aria-label="Let's Talk"
                >
                    {fields.map(({ name, label, y, height }) => {
                        const Control = name === "message" ? "textarea" : "input";
                        return (
                            <Control
                                key={name}
                                aria-label={label}
                                name={name}
                                type={name === "email" ? "email" : undefined}
                                autoComplete={name === "message" ? "off" : name}
                                required
                                style={{ top: (11 - y - height / 2) * pixelsPerUnit, height: height * pixelsPerUnit }}
                                onFocus={() => setFocused(name)}
                                value={contact[name]}
                                onChange={event => {
                                    const value = event.target.value;
                                    setContact(previous => ({ ...previous, [name]: value }));
                                }}
                            />
                        );
                    })}
                    <button
                        type="submit"
                        disabled={isSendingContact}
                        aria-label="Submit Message"
                        onFocus={() => setFocused("submit")}
                        onPointerEnter={() => setHovered(true)}
                        onPointerLeave={() => setHovered(false)}
                    />
                    <span role="status">{contactStatus}</span>
                    {stacked && (
                        <div className="terminal-links">
                            <a href="mailto:xylo4ai@xyloinc.com">xylo4ai@xyloinc.com</a>
                            <a href="tel:+919731175646">+91 97311 75646</a>
                            <a href="tel:+12233121415">+1 (223) 312-1415</a>
                        </div>
                    )}
                </form>
            </Html>
        </group>
    );
}
