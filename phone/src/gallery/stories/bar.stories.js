import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "preact/jsx-runtime";
// Bar (WEB-27, UX-R22): the head of a screen: of a screen she went into
// (the arrow, its subject); of the home (the logo, what happened with its
// count, the menu); of a conversation (the arrow, her face, her name, and
// the mark of who has the screen); a title too long, cut.
import { Badge, Bar, Corner, Face, Gesture, Logo, Logotype } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { the_bond_of } from "../the_people.js";
const words = the_gallery.samples;
const system = words.the_system;
const nothing = { does: 'taps', taps: () => undefined };
const Back = () => (_jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: words.back, glyph: "arrow_left", does: nothing }));
export default { title: 'Design/Bar', component: Bar };
export const the_bar_of_a_screen = {
    render: () => (_jsx("div", { class: "gallery-place", children: _jsx(Bar, { title: words.names[1], lead: _jsx(Back, {}) }) })),
};
export const the_bar_of_the_home = {
    render: () => (_jsx("div", { class: "gallery-place", children: _jsx(Bar, { title: system.cumino, lead: _jsx(Logo, { size: "small" }), end: _jsxs(_Fragment, { children: [_jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: system.what_happened, glyph: "bell", does: nothing, badge: _jsx(Badge, { count: 2, named: system.to_read(2) }) }), _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: system.the_menu, glyph: "ellipsis_vertical", does: nothing })] }) }) })),
};
export const the_bar_of_a_conversation = {
    render: () => (_jsx("div", { class: "gallery-place", children: _jsx(Bar, { title: words.names[1], lead: _jsx(Back, {}), face: _jsx(Face, { name: words.names[1], of: the_bond_of('Bruno') }), detail: system.a_line_of_the_bar, opens: () => undefined, end: _jsx(Corner, { label: system.whose_screen, chain: ['Messaggi'] }) }) })),
};
export const a_title_too_long = {
    render: () => (_jsx("div", { class: "gallery-place", children: _jsx(Bar, { title: words.a_long_name, lead: _jsx(Back, {}), end: _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: system.the_menu, glyph: "ellipsis_vertical", does: nothing }) }) })),
};
/** The signature in place of a title: the welcome, the first screen. */
export const the_logotype_in_a_bar = {
    render: () => (_jsx("div", { class: "gallery-place", children: _jsx(Bar, { title: system.cumino, lead: _jsx(Logo, { size: "small" }), end: _jsx(Logotype, { size: "small" }) }) })),
};
