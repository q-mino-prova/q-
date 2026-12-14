import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Section (WEB-27): a part of a screen under its heading, flat: a list, a
// group of switches; beside a card, which is one object.
import { Card, Face, List, Row, Section, Switch } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { the_bond_of } from "../the_people.js";
const words = the_gallery.samples;
const system = words.the_system;
const nothing = () => undefined;
export default { title: 'Design/Section', component: Section };
export const a_section_with_a_list = {
    render: () => (_jsx(Section, { title: system.a_section, children: _jsxs(List, { children: [_jsx(Row, { title: "Messaggi", glyph: "message_circle", opens: nothing }), _jsx(Row, { title: "Ping pong", glyph: "puzzle", opens: nothing })] }) })),
};
/** A card for one object (a person), a section for what is hers to turn. */
export const a_card_and_a_section = {
    render: () => (_jsxs("div", { class: "gallery-column", children: [_jsxs(Card, { children: [_jsx("p", { class: "gallery-row", children: _jsx(Face, { name: "Bruno", of: the_bond_of('Bruno'), size: "large" }) }), _jsx("h2", { children: "Bruno" }), _jsx("p", { children: system.a_line_of_the_bar })] }), _jsxs(Section, { title: system.a_section, children: [_jsx(Switch, { label: system.messages_with('Bruno'), on: true, turns: nothing }), _jsx(Switch, { label: system.ping_pong_with('Bruno'), on: false, turns: nothing })] })] })),
};
