import { Mail, Phone } from "lucide-react";
import "./ContactSection.css";
import "../common/Button.css";
import "../common/FormControls.css";
import "../common/Typography.css";
import PointingGuide from "../common/PointingGuide.jsx";

function ContactSection({
  contact,
  setContact,
  contactStatus,
  isSendingContact,
  submitContact
}) {
  return (
    <section className="section contact-section" id="contact" data-scroll-motion="section">
      <div className="contact-details">
        <p className="eyebrow">Contact us</p>
        <h2>Have a question or want to explore how AI can scale your business?</h2>
        <p>Reach out to us directly — we’d love to talk.</p>
        <a href="mailto:xylo4ai@xyloinc.com"><Mail aria-hidden="true" /> xylo4ai@xyloinc.com</a>
        <a href="tel:+919731756466"><Phone aria-hidden="true" /> +91 97311 75646</a>
        <a href="tel:+12313214115"><Phone aria-hidden="true" /> +1 (223) 312-1415</a>
        <small>We usually respond within 24 hours.</small>
      </div>
      <form className="contact-form" onSubmit={submitContact}>
        <h3>Let’s Talk</h3>
        <label>
          Full name
          <input
            autoComplete="name"
            required
            value={contact.name}
            onChange={(event) => setContact({ ...contact, name: event.target.value })}
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            autoComplete="email"
            required
            value={contact.email}
            onChange={(event) => setContact({ ...contact, email: event.target.value })}
          />
        </label>
        <label>
          Message
          <textarea
            rows="4"
            required
            placeholder="Tell us about your challenge—we’ll help you find the right AI solution."
            value={contact.message}
            onChange={(event) => setContact({ ...contact, message: event.target.value })}
          />
        </label>
        <div className="guided-action contact-submit">
          <button className="button" type="submit" disabled={isSendingContact}>
            {isSendingContact ? "Sending…" : "Submit"}
          </button>
          <PointingGuide />
        </div>
        {contactStatus && <p className="form-status" role="status">{contactStatus}</p>}
      </form>
    </section>
  );
}

export default ContactSection;
