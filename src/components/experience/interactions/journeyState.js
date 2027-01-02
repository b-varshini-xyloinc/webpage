export const journeyState = {
    opened: false,
    entering: false,
    entered: false,
    travel: 0,

    robotMouthOpened: false
};

export function enterUniverse() {
    if (
        journeyState.entering ||
        journeyState.entered
    ) {
        return;
    }

    journeyState.entering = true;
}

export function resetJourney() {
    journeyState.opened = false;
    journeyState.entering = false;
    journeyState.entered = false;
    journeyState.travel = 0;

    journeyState.robotMouthOpened = false;
}