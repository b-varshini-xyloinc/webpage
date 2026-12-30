import { Html, RoundedBox } from "@react-three/drei";
import "./ContactTerminal.css";

export default function ContactTerminal({ contactProps }) {
    if (!contactProps) return null;

    const {
        contact,
        setContact,
        contactStatus,
        isSendingContact,
        submitContact
    } = contactProps;

    return (
        <group
            position={[3, -3.5, 7]}
            rotation={[0, -Math.PI * 0.75, 0]}
        >

            {/* Terminal base */}
            <RoundedBox
                args={[3.8, 0.2, 2]}
                radius={0.08}
                position={[0, 0.1, 0]}
            >
                <meshStandardMaterial
                    color="#475569"
                    metalness={0.6}
                    roughness={0.35}
                />
            </RoundedBox>

            {/* Metallic support */}
            <mesh position={[0, 1, 0]}>
                <boxGeometry args={[1, 2, 0.5]} />

                <meshStandardMaterial
                    color="#64748b"
                    metalness={0.65}
                    roughness={0.3}
                />
            </mesh>

            {/* Physical screen */}
            <RoundedBox
                args={[5.8, 5.2, 0.25]}
                radius={0.1}
                position={[0, 3.5, 0]}
            >
                <meshStandardMaterial
                    color="#29364d"
                    metalness={0.5}
                    roughness={0.3}
                />
            </RoundedBox>

            {/* Functional HTML form */}
            <Html
                transform
                position={[0, 3.5, 0.15]}
                distanceFactor={4}
                occlude
                style={{ pointerEvents: "auto" }}
            >
                <form
                    className="contact-terminal-form"
                    onSubmit={submitContact}
                    onPointerDown={(event) =>
                        event.stopPropagation()
                    }
                >

                    <h2>
                        XYLO<span>4AI</span>
                    </h2>

                    <h3>Let's Talk</h3>

                    <label>
                        Full name

                        <input
                            autoComplete="name"
                            required
                            value={contact.name}
                            onChange={(event) =>
                                setContact((previous) => ({
                                    ...previous,
                                    name: event.target.value
                                }))
                            }
                        />
                    </label>

                    <label>
                        Email address

                        <input
                            type="email"
                            autoComplete="email"
                            required
                            value={contact.email}
                            onChange={(event) =>
                                setContact((previous) => ({
                                    ...previous,
                                    email: event.target.value
                                }))
                            }
                        />
                    </label>

                    <label>
                        Message

                        <textarea
                            rows="3"
                            required
                            value={contact.message}
                            onChange={(event) =>
                                setContact((previous) => ({
                                    ...previous,
                                    message: event.target.value
                                }))
                            }
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={isSendingContact}
                    >
                        {isSendingContact
                            ? "Sending..."
                            : "Submit"}
                    </button>

                    {contactStatus && (
                        <p role="status">
                            {contactStatus}
                        </p>
                    )}

                </form>
            </Html>

        </group>
    );
}