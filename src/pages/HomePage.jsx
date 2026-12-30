import { useEffect, useRef, useState } from "react";
import { useSolutions } from "../providers/SolutionsProvider.jsx";
import { useHomeScrollMotion } from "./useHomeScrollMotion.js";
import "./HomePage.css";
import "../components/common/Typography.css";
import BenefitsSection from "../components/home/BenefitsSection.jsx";
import ConsultationSection from "../components/home/ConsultationSection.jsx";
import ContactSection from "../components/home/ContactSection.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import IndustrySection from "../components/home/IndustrySection.jsx";
import SolutionsSection from "../components/home/SolutionsSection.jsx";
import ImmersiveExperience, { useAutomaticExperience } from "../components/experience/ImmersiveExperience.jsx";

function HomePage() {
  const { solutions } = useSolutions();
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState("");
  const [isSendingContact, setIsSendingContact] = useState(false);
  const homePageRef = useRef(null);
  const backToTopRef = useRef(null);
  const industrySectionRef = useRef(null);
  const [isIndustryVisible, setIsIndustryVisible] = useState(false);
  const experience = useAutomaticExperience();

  const [introComplete, setIntroComplete] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  const isIntroPlaying =
    !introComplete &&
    (!experience.checked || experience.canRender);

  const isIntroLoading =
    isIntroPlaying && !experience.ready;
  useHomeScrollMotion(homePageRef, backToTopRef, solutions);

  useEffect(() => {
    const section = industrySectionRef.current;
    if (!section) return undefined;
    if (!("IntersectionObserver" in window)) {
      setIsIndustryVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsIndustryVisible(entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function returnToTop() {
    homePageRef.current?.querySelector("h1")?.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  async function submitContact(event) {
    event.preventDefault();
    setIsSendingContact(true);
    setContactStatus("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          message: contact.message
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not send your message.");
      setContactStatus(result.message);
      setContact({ name: "", email: "", message: "" });
    } catch (error) {
      setContactStatus(error.message);
    } finally {
      setIsSendingContact(false);
    }
  }

  return (
    <main
      className="home-page"
      ref={homePageRef}
      data-immersive={experience.ready ? "" : undefined}
      data-intro-playing={isIntroPlaying ? "true" : "false"}
      data-intro-loading={isIntroLoading ? "true" : "false"}
    >

      {experience.canRender && (
        <ImmersiveExperience
          pageRef={homePageRef}
          onReady={experience.onReady}
          onFailure={experience.onFailure}
          hasEntered={hasEntered}
          contactProps={{
    contact,
    setContact,
    contactStatus,
    isSendingContact,
    submitContact
}}
          onIntroComplete={() => {
            console.log("Introduction completed");
            setIntroComplete(true);
          }}
        />

      )}
      {isIntroPlaying && experience.ready && !hasEntered && (
        <div className="cinematic-entry">
          <button
            className="cinematic-enter-btn"
            type="button"
            onClick={() => setHasEntered(true)}
          >
            Enter AI World
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      <div className="home-background-depth" aria-hidden="true">
        <span className="background-ring background-ring-top" />
        <span className="background-orb background-orb-top" />
        <span className="background-ring background-ring-middle" />
        <span className="background-orb background-orb-bottom" />
      </div>
      <HeroSection introComplete={introComplete} />
      <BenefitsSection />
      <SolutionsSection solutions={solutions} />
      <IndustrySection isVisible={isIndustryVisible} sectionRef={industrySectionRef} />
      <ConsultationSection />
      <ContactSection
        contact={contact}
        setContact={setContact}
        contactStatus={contactStatus}
        isSendingContact={isSendingContact}
        submitContact={submitContact}
      />
      <button className="back-to-top" type="button" aria-label="Back to top" ref={backToTopRef} onClick={returnToTop}>
        <span aria-hidden="true">↑</span>
      </button>
    </main>
  );
}

export default HomePage;
