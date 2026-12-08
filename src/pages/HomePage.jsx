import { useEffect, useRef, useState } from "react";
import { initialHomeRobots } from "../data/siteContent.js";
import { useSolutions } from "../providers/SolutionsProvider.jsx";
import "./HomePage.css";
import "../components/common/Typography.css";
import BackgroundRobots from "../components/common/BackgroundRobots.jsx";
import BenefitsSection from "../components/home/BenefitsSection.jsx";
import ConsultationSection from "../components/home/ConsultationSection.jsx";
import ContactSection from "../components/home/ContactSection.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import IndustrySection from "../components/home/IndustrySection.jsx";
import SolutionsSection from "../components/home/SolutionsSection.jsx";

function HomePage() {
  const { solutions, solutionsError } = useSolutions();
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState("");
  const [isSendingContact, setIsSendingContact] = useState(false);
  const industrySectionRef = useRef(null);
  const [isIndustryVisible, setIsIndustryVisible] = useState(false);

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
    <main className="home-page">
      <BackgroundRobots
        pageSelector=".home-page"
        robotClassName="home-background-robot"
        initialRobots={initialHomeRobots}
      />
      <HeroSection />
      <BenefitsSection />
      <SolutionsSection solutions={solutions} solutionsError={solutionsError} />
      <IndustrySection isVisible={isIndustryVisible} sectionRef={industrySectionRef} />
      <ConsultationSection />
      <ContactSection
        contact={contact}
        setContact={setContact}
        contactStatus={contactStatus}
        isSendingContact={isSendingContact}
        submitContact={submitContact}
      />
    </main>
  );
}

export default HomePage;
