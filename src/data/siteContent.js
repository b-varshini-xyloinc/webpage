import benefits from "./benefits.json";
import industries from "./industries.json";

export { benefits, industries };
export const requestSteps = ["Business", "Challenge", "Contact"];

export const initialRequestRobots = [
  { id: 0, top: 8, left: 72, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 1, top: 36, left: 8, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 2, top: 70, left: 62, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 3, top: 56, left: 34, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 4, top: 20, left: 54, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 },
  { id: 5, top: 82, left: 22, opacity: 0, scale: 0.6, size: 0.8, rotation: 0 }
];

export function industryAnchor(name) {
  return `industry-${name.toLowerCase().replace(/\s+/g, "-")}`;
}
