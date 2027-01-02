import { MathUtils } from "three";

import { journeyState } from "./journeyState.js";

import {
    tunnelPath,
    journeyLength,
    arrivalDistance
} from "../effects/DigitalTunnel.jsx";

// Original company destinations

export const destinations = [
    { id: "home", label: "Introduction", z: -100 },
    { id: "about", label: "Benefits", z: -145 },
    { id: "solutions", label: "AI Solutions", z: -190 },
    { id: "industries", label: "Industries", z: -250 },
    { id: "consultation", label: "Consultation", z: -300 },
    { id: "contact", label: "Contact", z: -360 },
    { id: "footer", label: "Footer", z: -420 }
];

// Separate robot journey destinations

export const scrollDestinations = [
    destinations[0],

    {
        id: "robot-gateway",
        label: "Robot Gateway",
        z: -115
    },

    {
        id: "robot-interior",
        label: "Inside Robot",
        z: -130
    },

    ...destinations.slice(1)
];

export const journeySelection = {
    solutionId: null,
    industryName: null
};

// Camera destination

export function travelToZ(z) {
    let closest = Infinity;
    let distance = 0;

    for (let i = 0; i <= 2000; i++) {
        const t = i / 2000;

        const point = tunnelPath.getPointAt(t);

        const difference = Math.abs(
            point.z - z
        );

        if (difference < closest) {
            closest = difference;
            distance = t * journeyLength;
        }
    }

    journeyState.travel = MathUtils.clamp(
        distance - arrivalDistance,
        0,
        journeyLength - arrivalDistance - 5
    );
}

export function navigateTo(id) {
    const destination = scrollDestinations.find(
        item => item.id === id
    );

    if (destination) {
        travelToZ(destination.z);
    }
}

// Scroll navigation

export function stepJourney(direction) {
    if (!journeyState.entered) return;

    direction = Math.sign(direction);

    if (!direction) return;

    const progress = MathUtils.clamp(
        (arrivalDistance + journeyState.travel) /
        journeyLength,
        0,
        1
    );

    const position = tunnelPath.getPointAt(progress);

    let currentIndex = 0;
    let closest = Infinity;

    scrollDestinations.forEach((destination, index) => {
        const difference = Math.abs(
            position.z - destination.z
        );

        if (difference < closest) {
            closest = difference;
            currentIndex = index;
        }
    });

    const current = scrollDestinations[currentIndex];

    // Require the user to open the mouth

    if (
        current.id === "robot-gateway" &&
        direction > 0 &&
        !journeyState.robotMouthOpened
    ) {
        console.log("Click the robot mouth first.");
        return;
    }

    const nextIndex = MathUtils.clamp(
        currentIndex + direction,
        0,
        scrollDestinations.length - 1
    );

    const next = scrollDestinations[nextIndex];

    console.log("Travelling to:", next.id);

    navigateTo(next.id);
}

// Existing solution interaction

export function openSolution(id) {
    journeySelection.solutionId = id;

    window.dispatchEvent(
        new CustomEvent("ai-select-solution", {
            detail: id
        })
    );

    navigateTo("solutions");
}

// Existing industry interaction

export function openIndustry(name) {
    journeySelection.industryName = name;

    window.dispatchEvent(
        new CustomEvent("ai-select-industry", {
            detail: name
        })
    );

    navigateTo("industries");
}