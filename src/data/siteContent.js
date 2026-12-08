export const benefits = [
  {
    icon: "sales",
    title: "More Sales",
    text: "AI-powered lead generation and qualification systems that work 24/7."
  },
  {
    icon: "automation",
    title: "Less Workload",
    text: "Automate repetitive tasks and free your team for strategic work."
  },
  {
    icon: "growth",
    title: "Faster Growth",
    text: "Scale operations without scaling headcount using intelligent automation."
  },
  {
    icon: "insights",
    title: "Smarter Decisions",
    text: "Get data-driven insights and predictive analytics at your fingertips."
  }
];

export const industries = [
  ["Real Estate", "Lead bots, site visit booking, CRM AI"],
  ["EdTech", "Student support, doubt bots, sales AI"],
  ["E-commerce", "Order support, AI marketing"],
  ["Manufacturing", "Demand forecasting, inventory AI"],
  ["Finance", "Report automation, risk AI"],
  ["Healthcare", "Appointment AI, patient support"]
];

export const requestSteps = ["Business", "Challenge", "Contact"];

export const initialRequestRobots = [
  { id: 0, top: 8, left: 72, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 1, top: 36, left: 8, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 2, top: 70, left: 62, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 3, top: 56, left: 34, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 4, top: 20, left: 54, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 5, top: 82, left: 22, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 }
];

export const initialHomeRobots = [
  ...initialRequestRobots,
  { id: 6, top: 14, left: 38, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 7, top: 44, left: 78, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 8, top: 66, left: 16, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 9, top: 88, left: 48, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 }
];

export function industryAnchor(name) {
  return `industry-${name.toLowerCase().replace(/\s+/g, "-")}`;
}
