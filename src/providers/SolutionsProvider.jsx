import { createContext, useContext } from "react";
import solutions from "../data/solutions.json";

const SolutionsContext = createContext(null);

export function SolutionsProvider({ children }) {
    return (
        <SolutionsContext.Provider value={{ solutions }}>
            {children}
        </SolutionsContext.Provider>
    );
}

export function useSolutions() {
    const context = useContext(SolutionsContext);

    if (!context) {
        throw new Error(
            "useSolutions must be used within a SolutionsProvider."
        );
    }

    return context;
}