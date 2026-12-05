import { useEffect, useRef, useState } from "react";

const benefits = [
  {
    icon: "↗",
    title: "More Sales",
    text: "AI-powered lead generation and qualification systems that work 24/7."
  },
  {
    icon: "ϟ",
    title: "Less Workload",
    text: "Automate repetitive tasks and free your team for strategic work."
  },
  {
    icon: "◎",
    title: "Faster Growth",
    text: "Scale operations without scaling headcount using intelligent automation."
  },
  {
    icon: "♧",
    title: "Smarter Decisions",
    text: "Get data-driven insights and predictive analytics at your fingertips."
  }
];
const industries = [
  ["Real Estate", "Lead bots, site visit booking, CRM AI"],
  ["EdTech", "Student support, doubt bots, sales AI"],
  ["E-commerce", "Order support, AI marketing"],
  ["Manufacturing", "Demand forecasting, inventory AI"],
  ["Finance", "Report automation, risk AI"]
];
const requestSteps = ["Business", "Challenge", "Contact"];
const initialRequestRobots = [
  { id: 0, top: 8, left: 72, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 1, top: 36, left: 8, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 2, top: 70, left: 62, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 3, top: 56, left: 34, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 4, top: 20, left: 54, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 5, top: 82, left: 22, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 }
];
const initialHomeRobots = [
  ...initialRequestRobots,
  { id: 6, top: 14, left: 38, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 7, top: 44, left: 78, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 8, top: 66, left: 16, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 9, top: 88, left: 48, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 }
];

function BrandIcon() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path d="M16 4v3M13 4h6" />
        <rect x="6" y="8" width="20" height="16" rx="5" />
        <path d="M10 26h12M11 28h10" />
        <circle cx="12" cy="15" r="1.5" />
        <circle cx="20" cy="15" r="1.5" />
        <path d="M12 20h8" />
      </svg>
    </span>
  );
}

function BackgroundRobots({
  pageSelector,
  robotClassName,
  initialRobots = initialRequestRobots
}) {
  const [robots, setRobots] = useState(initialRobots);
  const robotsRef = useRef(initialRobots);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stillRobots = initialRobots.map((robot) => ({ ...robot, opacity: 0.07, scale: 0.7 }));
      robotsRef.current = stillRobots;
      setRobots(stillRobots);
      return undefined;
    }

    let cancelled = false;
    const pendingTimers = new Set();

    function updateRobot(id, updates) {
      const updatedRobots = robotsRef.current.map((robot) => (
        robot.id === id ? { ...robot, ...updates } : robot
      ));
      robotsRef.current = updatedRobots;
      setRobots(updatedRobots);
    }

    function schedule(callback, delay) {
      const timer = window.setTimeout(() => {
        pendingTimers.delete(timer);
        callback();
      }, delay);
      pendingTimers.add(timer);
    }

    function choosePosition(id, size) {
      const page = document.querySelector(pageSelector);
      const pageWidth = page?.clientWidth || window.innerWidth;
      const pageHeight = page?.scrollHeight || window.innerHeight;
      const robotWidth = window.innerWidth <= 620
        ? 112
        : Math.max(130, Math.min(220, window.innerWidth * 0.18));
      const currentSize = robotWidth * size;
      const maxLeft = Math.max(2, 98 - ((currentSize * 1.35) / pageWidth) * 100);
      const maxTop = Math.max(2, 98 - ((currentSize * 1.35) / pageHeight) * 100);
      const cornerBandLeft = Math.min(24, Math.max(0, maxLeft - 2));
      const cornerBandTop = Math.min(24, Math.max(0, maxTop - 2));
      let bestPosition = { top: 5, left: 5 };
      let bestClearance = -Infinity;

      for (let attempt = 0; attempt < 100; attempt += 1) {
        let candidate;
        if (attempt < 40) {
          const corner = Math.floor(Math.random() * 4);
          const top = corner < 2
            ? 2 + Math.random() * cornerBandTop
            : maxTop - Math.random() * cornerBandTop;
          const left = corner % 2 === 0
            ? 2 + Math.random() * cornerBandLeft
            : maxLeft - Math.random() * cornerBandLeft;
          candidate = { top, left };
        } else {
          candidate = {
            top: 2 + Math.random() * Math.max(0, maxTop - 2),
            left: 2 + Math.random() * Math.max(0, maxLeft - 2)
          };
        }
        const clearance = Math.min(...robotsRef.current
          .filter((robot) => robot.id !== id)
          .map((robot) => {
            const otherSize = robotWidth * robot.size;
            const horizontal = ((candidate.left - robot.left) / 100) * pageWidth
              + (currentSize - otherSize) / 2;
            const vertical = ((candidate.top - robot.top) / 100) * pageHeight
              + (currentSize - otherSize) / 2;
            const requiredClearance = ((currentSize + otherSize) * 1.35) / 2 + 12;
            return Math.max(Math.abs(horizontal), Math.abs(vertical)) - requiredClearance;
          }));

        if (clearance > bestClearance) {
          bestClearance = clearance;
          bestPosition = candidate;
        }
        if (clearance > 0) return candidate;
      }

      return bestPosition;
    }

    function showAtRandomPosition(id, delay = 0) {
      const scale = 0.55 + Math.random() * 0.8;
      const { top, left } = choosePosition(id, scale);
      const rotation = Math.random() * 44 - 22;

      updateRobot(id, { top, left, opacity: 0, scale: scale * 0.65, size: scale, rotation });
      schedule(() => {
        if (cancelled) return;

        updateRobot(id, { opacity: 0.08 + Math.random() * 0.06, scale });
        schedule(() => {
          if (cancelled) return;

          updateRobot(id, { opacity: 0, scale: scale * 0.65, rotation: rotation + 12 });
          schedule(() => showAtRandomPosition(id, 0), 1200 + Math.random() * 600);
        }, 2800 + Math.random() * 2400);
      }, delay + 1300 + Math.random() * 400);
    }

    robots.forEach((robot) => showAtRandomPosition(robot.id, robot.id * 650));
    return () => {
      cancelled = true;
      pendingTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [initialRobots, pageSelector]);

  return (
    <>
      {robots.map((robot) => (
        <div
          className={robotClassName}
          aria-hidden="true"
          key={robot.id}
          style={{
            top: `${robot.top}%`,
            left: `${robot.left}%`,
            opacity: robot.opacity,
            transform: `scale(${robot.scale}) rotate(${robot.rotation}deg)`
          }}
        >
          <BrandIcon />
        </div>
      ))}
    </>
  );
}

function App() {
  const [solutions, setSolutions] = useState([]);
  const [solutionsError, setSolutionsError] = useState("");
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState("");
  const [isSendingContact, setIsSendingContact] = useState(false);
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

  useEffect(() => {
    async function loadSolutions() {
      try {
        const response = await fetch("/api/solutions");
        if (!response.ok) throw new Error("Could not load the solution list.");
        setSolutions(await response.json());
      } catch (error) {
        setSolutionsError(error.message);
      }
    }

    loadSolutions();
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

  if (window.location.pathname.replace(/\/+$/, "") === "/request") {
    return (
      <main className="request-page">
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

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="XYLO4AI home">
          <BrandIcon />
          <span className="brand-name">XYLO<span>4AI</span><small>Founder’s AI Solutions</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#solutions">AI Solutions</a>
          <a href="/request">Demo</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <a className="button button-small" href="#consultation">Get Started</a>
      </header>

      <main className="home-page">
        <BackgroundRobots
          pageSelector=".home-page"
          robotClassName="home-background-robot"
          initialRobots={initialHomeRobots}
        />
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Practical AI for growing businesses</p>
            <h1>Transforming Businesses with AI Intelligence</h1>
            <p className="hero-description">
              Install revenue-generating AI inside your business. More sales,
              less workload, faster growth, smarter decisions.
            </p>
            <div className="hero-actions">
              <a className="button" href="#consultation">Start AI Journey</a>
              <a className="button button-outline" href="#solutions">View Solutions</a>
            </div>
          </div>

          <div className="hero-mascot" aria-hidden="true">
            <div className="mascot-shield">
              <span className="mascot-orbit orbit-outer" />
              <span className="mascot-orbit orbit-inner" />
              <div className="robot">
                <span className="robot-antenna" />
                <div className="robot-head">
                  <div className="robot-face">
                    <span />
                    <span />
                  </div>
                </div>
                <span className="robot-neck" />
                <span className="robot-arm robot-arm-left" />
                <span className="robot-arm robot-arm-right" />
                <div className="robot-body">
                  <span className="robot-chest-mark">✦</span>
                  <span className="robot-panel panel-left" />
                  <span className="robot-panel panel-right" />
                </div>
                <span className="robot-leg robot-leg-left" />
                <span className="robot-leg robot-leg-right" />
              </div>
              <span className="mascot-light light-one" />
              <span className="mascot-light light-two" />
            </div>
          </div>

          <div className="hero-stats">
            <div><strong>24/7</strong><span>AI Operations</span></div>
            <div><strong>60%</strong><span>Cost Reduction</span></div>
            <div><strong>3×</strong><span>Faster Growth</span></div>
          </div>
        </section>

        <section className="section benefits-section" id="about">
          <div className="section-heading">
            <h2>What XYLO<span>4AI</span> Delivers</h2>
            <p>We design and deploy intelligent AI systems that turn ideas into scalable, real-world products.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.title}>
                <span className="benefit-icon" aria-hidden="true">{benefit.icon}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section solutions-section" id="services">
          <div className="section-heading">
            <h2>XYLO<span>4AI</span> Solution Stack</h2>
            <p>Explore real AI systems built for real business impact.</p>
          </div>
          <div className="solution-list" id="solutions">
            {solutionsError && <p className="notice error" role="alert">{solutionsError}</p>}
            {!solutionsError && solutions.length === 0 && <p className="notice">Loading solutions…</p>}
            {solutions.map((solution, index) => (
              <article className="solution-row" id={`solution-${solution.id}`} key={solution.id}>
                <span className={`solution-icon solution-icon-${index % 4}`} aria-hidden="true">
                  {["▤", "↗", "▢", "🛒"][index % 4]}
                </span>
                <div>
                  <h3>{solution.name}</h3>
                  <p>{solution.description}</p>
                  <a href="/request">View Demo →</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section industry-section" id="industries">
          <div className="section-heading">
            <h2>Industry-Specific AI Solutions</h2>
            <p>Vertical solutions tailored to your industry’s unique challenges.</p>
          </div>
          <div className="industry-content">
            <div className="industry-art" aria-hidden="true">
              <div className="industry-robot">
                <span className="industry-robot-antenna" />
                <div className="industry-robot-head">
                  <span />
                  <span />
                </div>
                <span className="industry-robot-neck" />
                <div className="industry-robot-body"><span>✦</span></div>
                <span className="industry-robot-arm left" />
                <span className="industry-robot-arm right" />
              </div>
              <span className="network-node node-one">Sales</span>
              <span className="network-node node-two">Data</span>
              <span className="network-node node-three">Support</span>
              <span className="network-node node-four">Automation</span>
              <span className="network-line line-one" />
              <span className="network-line line-two" />
              <span className="network-line line-three" />
              <span className="network-line line-four" />
            </div>
            <div className="industry-list" aria-label="AI solution industry tree">
              <div className="industry-root">
                <span className="industry-root-dot">✦</span>
                <strong>AI Solutions</strong>
              </div>
              {industries.map(([name, description], index) => (
                <div
                  className="industry-item"
                  id={`industry-${name.toLowerCase().replace(/\s+/g, "-")}`}
                  key={name}
                >
                  <span className="industry-dot">{["⌂", "◇", "▣", "▤", "$"][index]}</span>
                  <div><h3>{name}</h3><p>{description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section consultation-section" id="consultation">
          <div className="consultation-copy">
            <p className="eyebrow">Your next step</p>
            <h2>Ready to Install AI Systems That Generate Revenue?</h2>
            <p>Most companies sell tools. XYLO4AI builds systems that drive real business outcomes.</p>
            <ul>
              <li>Free initial consultation</li>
              <li>Custom AI strategy for your business</li>
              <li>ROI analysis and timeline</li>
              <li>No commitment required</li>
            </ul>
            <a className="button demo-button" href="/request">
              <span>Book Your Free Demo</span>
            </a>
            <small>Join 100+ founders who’ve transformed their businesses with AI</small>
          </div>
          <div className="consultation-art" aria-label="Illustration of a business consultation">
            <div className="chart-card"><span>Business growth</span><b>↗ 42%</b><i /></div>
            <div className="consultation-people"><span>👨🏻‍💼</span><span>👩🏻‍💼</span></div>
            <div className="phone-card"><span>AI Strategy</span><b>✦</b><i /><i /><i /></div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-details">
            <p className="eyebrow">Contact us</p>
            <h2>Have a question or want to explore how AI can scale your business?</h2>
            <p>Reach out to us directly — we’d love to talk.</p>
            <a href="mailto:xylo4ai@xyloinc.com">✉ &nbsp; xylo4ai@xyloinc.com</a>
            <a href="tel:+919731756466">☎ &nbsp; +91 97311 75646</a>
            <a href="tel:+12313214115">☎ &nbsp; +1 (223) 312-1415</a>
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
            <button className="button" type="submit" disabled={isSendingContact}>
              {isSendingContact ? "Sending…" : "Submit"}
            </button>
            {contactStatus && <p className="form-status" role="status">{contactStatus}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#home">
              <BrandIcon />
              <span className="brand-name">XYLO<span>4AI</span><small>Founder’s AI Solutions</small></span>
            </a>
            <p>Intelligence built for founders that drive revenue, reduce workload, and accelerate growth.</p>
            <div className="footer-socials" aria-label="Contact links">
              <a href="#contact" aria-label="LinkedIn">in</a>
              <a href="#contact" aria-label="Instagram">◎</a>
              <a href="#contact" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div>
            <h3>Solutions</h3>
            {solutions.map((solution) => (
              <a href={`#solution-${solution.id}`} key={solution.id}>{solution.name}</a>
            ))}
          </div>
          <div>
            <h3>Industries</h3>
            {industries.map(([name]) => (
              <a href={`#industry-${name.toLowerCase().replace(/\s+/g, "-")}`} key={name}>{name}</a>
            ))}
          </div>
          <div>
            <h3>Get Started</h3>
            <a href="/request">Book Your Free Demo</a>
            <a href="#contact">Contact Us</a>
            <div className="footer-badges" aria-label="AI innovation and support badges">
              <div className="footer-badge"><strong>AI</strong><small>INNOVATION</small></div>
              <div className="footer-badge"><strong>24/7</strong><small>SUPPORT</small></div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 XYLOINC Technology Pvt LTD. All rights reserved.</span>
          <span>Made with ♥ by XYLOINC Team</span>
        </div>
      </footer>
    </>
  );
}

export default App;
