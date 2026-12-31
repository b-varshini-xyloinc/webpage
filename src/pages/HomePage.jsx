import { useEffect, useRef, useState } from "react";
import { saveLead } from "../services/leadService.js";
import { useSolutions } from "../providers/SolutionsProvider.jsx";
import RequestPage from "./RequestPage.jsx";
import "./HomePage.css";
import "../components/common/Typography.css";

import BenefitsSection from "../components/home/BenefitsSection.jsx";
import ConsultationSection from "../components/home/ConsultationSection.jsx";
import ContactSection from "../components/home/ContactSection.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import IndustrySection from "../components/home/IndustrySection.jsx";
import SolutionsSection from "../components/home/SolutionsSection.jsx";

import ImmersiveExperience, {
    useAutomaticExperience
} from "../components/experience/ImmersiveExperience.jsx";


import SiteFooter from "../components/layout/SiteFooter.jsx";
import SiteHeader from "../components/layout/SiteHeader.jsx";

function HomePage() {
    const { solutions } = useSolutions();

    const homePageRef = useRef(null);
    const industrySectionRef = useRef(null);

    const experience = useAutomaticExperience();

    const [entered, setEntered] = useState(false);
    const [showContact, setShowContact] = useState(false);
    const [showBooking, setShowBooking] = useState(false);
    useEffect(() => {
    function openBooking() {
        setShowBooking(true);
    }

    window.addEventListener("ai-open-booking", openBooking);

    return () => {
        window.removeEventListener("ai-open-booking", openBooking);
    };
}, []);
    useEffect(() => {
        function updateContactVisibility(event) {
            setShowContact(event.detail === true);
        }

        window.addEventListener(
            "ai-contact-visibility",
            updateContactVisibility
        );

        return () => {
            window.removeEventListener(
                "ai-contact-visibility",
                updateContactVisibility
            );
        };
    }, []);

    const [contact, setContact] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [contactStatus, setContactStatus] = useState("");
    const [isSendingContact, setIsSendingContact] = useState(false);

    useEffect(() => {
        if (!experience.ready) return;

        const previous = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previous;
        };
    }, [experience.ready]);

    function submitContact(event) {
        event.preventDefault();

        setIsSendingContact(true);
        setContactStatus("");

        try {
            const result = saveLead(contact);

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
            data-immersive={
                experience.ready ? "" : undefined
            }
        >
            {experience.canRender && (
                <ImmersiveExperience
                    pageRef={homePageRef}
                    onReady={experience.onReady}
                    onFailure={experience.onFailure}
                    onIntroComplete={() => setEntered(true)}
                />
            )}

            {experience.ready ? (
                <div className="journey-interface">

                    {!entered ? (
                        <>
                            <div className="journey-instructions">
                                <h1>XYLO4AI</h1>

                                <p>
                                    Click the brain. Explore its intelligence.
                                </p>

                                <small>
                                    Open the brain and select its processor.
                                </small>
                            </div>


                        </>
                    ) : (
                        <div className="journey-instructions">
                            <h1>XYLO4AI</h1>

                            <p>Scroll to travel through intelligence</p>
                        </div>
                    )}

                </div>
            ) : experience.checked && !experience.canRender ? (
                <>
                    <SiteHeader />

                    <HeroSection introComplete={true} />

                    <BenefitsSection />

                    <SolutionsSection solutions={solutions} />

                    <IndustrySection
                        isVisible={true}
                        sectionRef={industrySectionRef}
                    />

                    <ConsultationSection />

                    <ContactSection
                        contact={contact}
                        setContact={setContact}
                        contactStatus={contactStatus}
                        isSendingContact={isSendingContact}
                        submitContact={submitContact}
                    />

                    <SiteFooter />
                </>
            ) : (
                <div className="journey-loading" role="status">
                    XYLO4AI
                </div>
            )}
            {experience.ready && entered && showContact && (
                <div
                    className="immersive-contact-overlay"
                    onWheel={event => event.stopPropagation()}
                    onPointerDown={event => event.stopPropagation()}
                    onPointerMove={event => event.stopPropagation()}
                    onPointerUp={event => event.stopPropagation()}
                    onKeyDown={event => event.stopPropagation()}
                >
                    <ContactSection
                        contact={contact}
                        setContact={setContact}
                        contactStatus={contactStatus}
                        isSendingContact={isSendingContact}
                        submitContact={submitContact}
                    />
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