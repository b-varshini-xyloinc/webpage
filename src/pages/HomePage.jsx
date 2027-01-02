import { useEffect, useRef, useState } from "react";

import { saveLead } from "../services/leadService.js";

import RequestPage from "./RequestPage.jsx";

import ImmersiveExperience, {
    useAutomaticExperience
} from "../components/experience/ImmersiveExperience.jsx";

import JourneyInstructions
    from "../components/experience/JourneyInstructions.jsx";

import "./HomePage.css";
import "../components/common/Typography.css";

function HomePage() {
    const homePageRef = useRef(null);

    const experience = useAutomaticExperience();

    const [entered, setEntered] = useState(false);
    const [showBooking, setShowBooking] = useState(false);

    const [contact, setContact] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [contactStatus, setContactStatus] = useState("");
    const [isSendingContact, setIsSendingContact] = useState(false);

    useEffect(() => {
        function openBooking() {
            setShowBooking(true);
        }

        window.addEventListener(
            "ai-open-booking",
            openBooking
        );

        return () => {
            window.removeEventListener(
                "ai-open-booking",
                openBooking
            );
        };
    }, []);

    useEffect(() => {
        const previous = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previous;
        };
    }, []);

    useEffect(() => {
        if (!experience.ready) {
            setEntered(false);
        }
    }, [experience.ready]);

    async function submitContact(event) {
        event.preventDefault();

        setIsSendingContact(true);
        setContactStatus("");

        try {
            const result = await saveLead(contact);

            setContactStatus(result.message);

            setContact({
                name: "",
                email: "",
                message: ""
            });
        } catch (error) {
            setContactStatus(error.message);
        } finally {
            setIsSendingContact(false);
        }
    }

    return (
        <main
            ref={homePageRef}
            className="home-page"
            data-immersive=""
            style={{
                position: "relative",
                width: "100%",
                height: "100dvh",
                overflow: "hidden",
                background: "#03050b"
            }}
        >
            {experience.canRender && (
                <ImmersiveExperience
                    pageRef={homePageRef}
                    onReady={experience.onReady}
                    onFailure={experience.onFailure}
                    contactProps={{
                        contact,
                        setContact,
                        contactStatus,
                        isSendingContact,
                        submitContact
                    }}
                    onIntroComplete={() => setEntered(true)}
                />
            )}

            {/* Initial brain instructions */}

            {experience.ready && !entered && (
                <div className="journey-interface">
                    <div className="journey-instructions">
                        <h1>XYLO4AI</h1>

                        <p>
                            Click the brain.
                            Explore its intelligence.
                        </p>

                        <small>
                            Open the brain and select its processor.
                        </small>
                    </div>
                </div>
            )}

            {/* NEW: Instructions outside the 3D Canvas */}

            {experience.ready && entered && !showBooking && (
                <JourneyInstructions />
            )}

            {/* Loading */}

            {!experience.ready &&
                (!experience.checked || experience.canRender) && (
                    <div
                        className="journey-loading"
                        role="status"
                    >
                        XYLO4AI
                    </div>
                )}

            {/* Error screen */}

            {experience.checked && !experience.canRender && (
                <div
                    role="alert"
                    style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#03050b",
                        color: "#dce5ed",
                        textAlign: "center",
                        padding: "24px"
                    }}
                >
                    <h1>XYLO4AI</h1>

                    <p>
                        The immersive experience could not start.
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            marginTop: "24px",
                            padding: "12px 26px",
                            background: "#10212e",
                            color: "#dce5ed",
                            border: "1px solid #168ba4",
                            borderRadius: "8px",
                            cursor: "pointer"
                        }}
                    >
                        Reload Experience
                    </button>
                </div>
            )}

            {showBooking && (
                <div className="ai-booking-overlay">
                    <RequestPage
                        onClose={() => setShowBooking(false)}
                    />
                </div>
            )}
        </main>
    );
}

export default HomePage;