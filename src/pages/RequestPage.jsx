import { useRef, useState } from "react";
import { industries, requestSteps } from "../data/siteContent.js";
import "./RequestPage.css";
import BackgroundRobots from "../components/common/BackgroundRobots.jsx";
import BrandIcon from "../components/common/BrandIcon.jsx";
import ImmersiveExperience, { useAutomaticExperience } from "../components/experience/ImmersiveExperience.jsx";
import "../components/common/Button.css";
import "../components/common/FormControls.css";
import "../components/common/Typography.css";

function RequestPage() {
  const pageRef = useRef(null);
  const experience = useAutomaticExperience();
  const [problem, setProblem] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    description: ""
  });
  const [problemStatus, setProblemStatus] = useState("");
  const [isSubmittingProblem, setIsSubmittingProblem] = useState(false);
  const [requestStep, setRequestStep] = useState(1);
  const [problemSubmitted, setProblemSubmitted] = useState(false);

  async function submitProblem(event) {
    event.preventDefault();
    setIsSubmittingProblem(true);
    setProblemStatus("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: problem.name,
          email: problem.email,
          company: problem.company,
          industry: problem.industry,
          interestedIn: "AI solution consultation",
          message: problem.description
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not submit your request.");
      setProblemStatus("Thanks! Your request is in. Our team will be in touch.");
      setProblemSubmitted(true);
    } catch (error) {
      setProblemStatus(error.message);
    } finally {
      setIsSubmittingProblem(false);
    }
  }

  function handleRequestFormSubmit(event) {
    if (requestStep < requestSteps.length) {
      event.preventDefault();
      setRequestStep((current) => current + 1);
      return;
    }

    submitProblem(event);
  }

  return (
    <main className="request-page" ref={pageRef} data-immersive={experience.ready ? "" : undefined}>
      {experience.canRender && (
        <ImmersiveExperience
          pageRef={pageRef}
          onReady={experience.onReady}
          onFailure={experience.onFailure}
        />
      )}
      <BackgroundRobots pageSelector=".request-page" robotClassName="request-background-robot" />
      <header className="request-header">
        <a className="brand" href="/" aria-label="XYLO4AI home">
          <BrandIcon />
          <span className="brand-name">XYLO<span>4AI</span><small>Founder’s AI Solutions</small></span>
        </a>
        <a className="nav-button" href="/">Back to Home</a>
      </header>
      <section className="request-content">
        <div className="request-intro">
          <p className="eyebrow">Let’s find the right solution</p>
          <h1>Tell us about your business challenge.</h1>
          <p>Share what’s slowing your team down. We’ll review your needs and suggest a practical AI solution.</p>
          <div className="request-promise">
            <span>✦</span>
            <p>Three quick steps to a solution tailored to your business.</p>
          </div>
        </div>
        <div className="request-wizard">
          {problemSubmitted ? (
            <div className="request-success" role="status">
              <span className="success-check">✓</span>
              <p className="eyebrow">Request submitted</p>
              <h2>Thanks for sharing your challenge.</h2>
              <p>{problemStatus}</p>
              <a className="button" href="/">Back to Home</a>
            </div>
          ) : (
            <>
              <ol className="request-stepper" aria-label="Request form progress">
                {requestSteps.map((step, index) => (
                  <li
                    className={requestStep === index + 1 ? "active" : requestStep > index + 1 ? "complete" : ""}
                    key={step}
                  >
                    <span>{requestStep > index + 1 ? "✓" : index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <form className="request-form" onSubmit={handleRequestFormSubmit}>
                {requestStep === 1 && (
                  <div className="request-step-content">
                    <p className="step-kicker">Step 1 of 3</p>
                    <h2>About your business</h2>
                    <label>
                      Company name
                      <input
                        autoComplete="organization"
                        value={problem.company}
                        onChange={(event) => setProblem({ ...problem, company: event.target.value })}
                      />
                    </label>
                    <label>
                      Industry
                      <select
                        required
                        value={problem.industry}
                        onChange={(event) => setProblem({ ...problem, industry: event.target.value })}
                      >
                        <option value="">Select your industry</option>
                        {industries.map(([name]) => <option key={name}>{name}</option>)}
                        <option>Other</option>
                      </select>
                    </label>
                  </div>
                )}
                {requestStep === 2 && (
                  <div className="request-step-content">
                    <p className="step-kicker">Step 2 of 3</p>
                    <h2>What would you like to solve?</h2>
                    <p className="step-help">
                      A little detail helps us recommend an AI solution that fits.
                    </p>
                    <label>
                      Describe your business challenge
                      <textarea
                        required
                        rows="6"
                        placeholder="Tell us what takes too much time, costs too much, or could work better. We’ll help you find the right AI solution."
                        value={problem.description}
                        onChange={(event) => setProblem({ ...problem, description: event.target.value })}
                      />
                    </label>
                  </div>
                )}
                {requestStep === 3 && (
                  <div className="request-step-content">
                    <p className="step-kicker">Step 3 of 3</p>
                    <h2>How can we reach you?</h2>
                    <label>
                      Full name
                      <input
                        autoComplete="name"
                        required
                        value={problem.name}
                        onChange={(event) => setProblem({ ...problem, name: event.target.value })}
                      />
                    </label>
                    <label>
                      Email address
                      <input
                        autoComplete="email"
                        type="email"
                        required
                        value={problem.email}
                        onChange={(event) => setProblem({ ...problem, email: event.target.value })}
                      />
                    </label>
                  </div>
                )}
                <div className="request-actions">
                  {requestStep > 1 && (
                    <button
                      className="button button-secondary"
                      type="button"
                      onClick={() => setRequestStep((current) => current - 1)}
                    >
                      Back
                    </button>
                  )}
                  <button className="button" type="submit" disabled={isSubmittingProblem}>
                    {requestStep < 3
                      ? "Continue"
                      : isSubmittingProblem
                        ? "Submitting…"
                        : "Submit Your Request"}
                  </button>
                </div>
                {problemStatus && <p className="form-status" role="alert">{problemStatus}</p>}
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default RequestPage;
