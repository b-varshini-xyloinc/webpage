import { createContext, useContext, useEffect, useState } from "react";
import defaultSolutions from "../../server/data/solutions.json";

const SolutionsContext = createContext(null);

export function SolutionsProvider({ children }) {
  const [solutions, setSolutions] = useState(defaultSolutions);

  useEffect(() => {
    const controller = new AbortController();
    async function loadSolutions() {
      try {
        const response = await fetch("/api/solutions", { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data) || !data.length || !data.every(item => item?.id && typeof item.name === "string" && typeof item.description === "string")) {
          throw new Error("Invalid solution list");
        }
        setSolutions(data);
      } catch (error) {
        if (!controller.signal.aborted) console.warn("Using bundled solutions", error);
      }
    }

    loadSolutions();
    return () => controller.abort();
  }, []);

  return (
    <SolutionsContext.Provider value={{ solutions }}>
      {children}
    </SolutionsContext.Provider>
  );
}

export function useSolutions() {
  const context = useContext(SolutionsContext);
  if (!context) throw new Error("useSolutions must be used within a SolutionsProvider.");
  return context;
}
