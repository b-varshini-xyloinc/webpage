import { createContext, useContext, useEffect, useState } from "react";

const SolutionsContext = createContext(null);

export function SolutionsProvider({ children }) {
  const [solutions, setSolutions] = useState([]);
  const [solutionsError, setSolutionsError] = useState("");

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

  return (
    <SolutionsContext.Provider value={{ solutions, solutionsError }}>
      {children}
    </SolutionsContext.Provider>
  );
}

export function useSolutions() {
  const context = useContext(SolutionsContext);
  if (!context) throw new Error("useSolutions must be used within a SolutionsProvider.");
  return context;
}
