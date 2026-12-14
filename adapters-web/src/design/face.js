import { jsx as _jsx } from "preact/jsx-runtime";
// Face (WEB-27, UX-R1): a person's face where she appears (a row of the
// home, the bar of a conversation, her card): her initial on one of eight
// colours, taken from what she is known by here (the bond), so that the
// same person has the same colour everywhere and the eye finds her by it.
// It is the "colour of the face" in its simplest form: nobody chooses it
// yet. A face she taps (on a row: her card) is a button with a finger's
// target; beside her name it is decoration, and says nothing to a screen
// reader. The logo never stands where a face goes (PWA-7).
// [Q, C, 13 Dec 2026]
import { Icon } from "./icon.js";
/** The eight colours of a face, of the roan family (`--face-*`). */
export const the_colours_of_a_face = [
    'cumin',
    'brick',
    'plum',
    'slate',
    'sea',
    'sage',
    'moss',
    'ochre',
];
/**
 * The colour of a face, from what it is taken from (a bond's id): the same
 * for the same text, on every phone and at every start, spread evenly over
 * the eight (FNV-1a over the text, then MurmurHash3's last mix, so that
 * texts that differ by little do not share a colour by their last bits).
 */
export const the_colour_of_a_face = (of) => {
    let hash = 0x811c9dc5;
    for (let at = 0; at < of.length; at += 1) {
        hash ^= of.charCodeAt(at);
        hash = Math.imul(hash, 0x01000193);
    }
    hash ^= hash >>> 16;
    hash = Math.imul(hash, 0x85ebca6b);
    hash ^= hash >>> 13;
    hash = Math.imul(hash, 0xc2b2ae35);
    hash ^= hash >>> 16;
    return the_colours_of_a_face[(hash >>> 0) % the_colours_of_a_face.length] ?? 'slate';
};
/** The initial of a name: its first letter (a whole code point, an emoji too), as a capital; none for an empty name. */
export const the_initial_of = (name) => {
    const first = name.trim().codePointAt(0);
    return first === undefined ? '' : String.fromCodePoint(first).toLocaleUpperCase();
};
export const Face = (props) => {
    const initial = the_initial_of(props.name);
    const drawn = initial === '' ? _jsx(Icon, { glyph: "user" }) : initial;
    const opens = props.opens;
    const colour = the_colour_of_a_face(props.of);
    const size = props.size ?? 'medium';
    return opens === undefined ? (_jsx("span", { class: "face", "data-colour": colour, "data-size": size, "aria-hidden": "true", children: drawn })) : (_jsx("button", { type: "button", class: "face", "data-colour": colour, "data-size": size, "aria-label": opens.label, onClick: () => {
            opens.taps();
        }, children: drawn }));
};
