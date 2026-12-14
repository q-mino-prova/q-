import { jsx as _jsx } from "preact/jsx-runtime";
/** The glyphs of the chat, each its paths on a grid of 24. */
const the_glyphs = {
    send: [
        'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
        'm21.854 2.147-10.94 10.939',
    ],
    clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 6v6l4 2'],
    check_check: ['M18 6 7 17l-5-5', 'm22 10-7.5 7.5L13 16'],
    circle_alert: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 8v4', 'M12 16h.01'],
    circle_minus: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M8 12h8'],
    rotate: ['M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8', 'M3 3v5h5'],
    copy: [
        'M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z',
        'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2',
    ],
    arrow_down: ['M12 5v14', 'm19 12-7 7-7-7'],
    message_circle: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z'],
};
/**
 * A glyph, in the colour of its text: hidden from a screen reader beside
 * the words that say it, or named when it stands alone (a stage in a
 * bubble, WEB-35).
 */
export const Glyph = (props) => (_jsx("svg", { class: "icon", "data-glyph": props.glyph, "data-size": props.size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", focusable: "false", ...(props.named === undefined
        ? { 'aria-hidden': 'true' }
        : { role: 'img', 'aria-label': props.named }), children: the_glyphs[props.glyph].map((d) => (_jsx("path", { d: d }, d))) }));
/** The glyph of a stage: a clock on its way, a double check delivered, an alert for what went wrong, a minus for what she did herself. */
export const the_glyph_of = (stage) => {
    switch (stage.stage) {
        case 'on_its_way':
            return 'clock';
        case 'delivered':
            return 'check_check';
        case 'no_receipt':
        case 'could_not_be_delivered':
        case 'held':
            return 'circle_alert';
        // Her own gesture, not a fault (part M7): called off while it waited, or its letter put aside.
        case 'called_off':
        case 'put_aside':
            return 'circle_minus';
    }
};
