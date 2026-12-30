import { useEffect, useState } from "react";
import { aiInteractionState } from "./aiInteractionState.js";
import "./ExperienceControls.css";

export default function ExperienceControls() {
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setSelected(
                aiInteractionState.selectedService
            );
        }, 100);

        return () => window.clearInterval(timer);
    }, []);

    function returnToBrain() {
        aiInteractionState.selectedService = null;
        setSelected(null);
    }

    if (!selected) return null;

    return (
        <div className="experience-controls">
            <button
                type="button"
                className="experience-back-button"
                onClick={returnToBrain}
            >
                <span aria-hidden="true">←</span>
                Back to AI Brain
            </button>
        </div>
    );
}