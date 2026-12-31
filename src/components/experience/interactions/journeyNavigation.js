import { MathUtils } from "three";

import { journeyState } from "./journeyState.js";

import {
    tunnelPath,
    journeyLength,
    arrivalDistance
} from "../effects/DigitalTunnel.jsx";

export const destinations = [
    { id: "home", label: "Introduction", z: -100 },
    { id: "about", label: "Benefits", z: -145 },
    { id: "solutions", label: "AI Solutions", z: -190 },
    { id: "industries", label: "Industries", z: -250 },
    { id: "consultation", label: "Consultation", z: -300 },
    { id: "contact", label: "Contact", z: -360 },
    { id: "footer", label: "Footer", z: -420 }
];

export const journeySelection = {
    solutionId: null,
    industryName: null
};

export function travelToZ(z) {
    let closest = Infinity;
    let distance = 0;

    for (let i = 0; i <= 2000; i++) {
        const t = i / 2000;
        const point = tunnelPath.getPointAt(t);

        const difference = Math.abs(point.z - z);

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
    const destination = destinations.find(
        item => item.id === id
    );

    if (destination) {
        travelToZ(destination.z);
    }
}

export function openSolution(id) {
    journeySelection.solutionId = id;

    window.dispatchEvent(
        new CustomEvent("ai-select-solution", {
            detail: id
        })
    );

    navigateTo("solutions");
}

export function openIndustry(name) {
    journeySelection.industryName = name;

    window.dispatchEvent(
        new CustomEvent("ai-select-industry", {
            detail: name
        })
    );

    navigateTo("industries");
}