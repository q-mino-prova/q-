import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// List and Row (WEB-27): rows plain, with a detail, opened, with gestures
// after, a long title. PersonRow: a list of chats, the kernel's face and
// name, and the line of a part in the row's areas; the rows the kernel
// draws alone; a row in its states; a long name and a long line, cut.
import { Badge, Credit, Face, Gesture, Icon, List, Mark, PersonRow, Row, Slot, } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { the_bond_of } from "../the_people.js";
import { InItsStates } from "../in_its_states.js";
const words = the_gallery.samples;
const system = words.the_system;
const rows = system.the_rows;
const nothing = () => undefined;
export default { title: 'Design/List', component: List };
export const rows_she_opens = {
    render: () => (_jsx(List, { label: words.contacts, children: words.names.map((name) => (_jsx(Row, { title: name, glyph: "user", detail: words.a_handshake, opens: nothing }, name))) })),
};
export const rows_with_gestures = {
    render: () => (_jsx(List, { label: words.contacts, children: words.names.map((name) => (_jsx(Row, { title: name, glyph: "user", trail: _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: words.rename_it, glyph: "pencil", does: { does: 'taps', taps: nothing } }) }, name))) })),
};
export const plain_rows = {
    render: () => (_jsx(List, { children: words.names.map((name) => (_jsx(Row, { title: name }, name))) })),
};
export const a_long_title = {
    render: () => (_jsx(List, { children: _jsx(Row, { title: words.a_long_name, glyph: "user", detail: words.a_handshake, opens: nothing }) })),
};
/**
 * What a part of an extension's draws on a row (WEB-35): plain elements in
 * the row's areas (`.row-areas`: `meta`, `line`, `end`), with the kernel's
 * classes; no import of the kernel's components.
 */
const TheLineOfAPart = (props) => {
    const attend = props.to_read === undefined ? 'no' : 'yes';
    return (_jsxs("p", { class: "row-areas", children: [_jsx("time", { "data-area": "meta", "data-attend": attend, children: props.at }), _jsxs("span", { "data-area": "line", "data-attend": attend, children: [props.stage !== undefined && (_jsx(Icon, { glyph: props.stage.glyph, named: props.stage.named, size: "small" })), _jsx("span", { "data-part": "words", children: props.line })] }), props.to_read !== undefined && (_jsx("span", { "data-area": "end", children: _jsx(Badge, { count: props.to_read, named: system.to_read(props.to_read) }) }))] }));
};
/** A row of the home with its chat: the kernel's mark and slot around the part, drawing nothing on the row. */
const AChatRow = (props) => (_jsx(PersonRow, { name: props.name, face: _jsx(Face, { name: props.name, of: the_bond_of(props.name), opens: { label: system.open_the_card_of(props.name), taps: nothing } }), children: _jsx(Mark, { name: "Messaggi", title: words.the_mark_of('Messaggi'), children: _jsx(Slot, { place: "a_bond_in_my_contacts", subject: props.name, label: "Chat", about: props.name, face_of: the_bond_of(props.name), words: words.the_slot, children: () => (_jsx(TheLineOfAPart, { line: props.line, at: props.at, ...(props.to_read === undefined ? {} : { to_read: props.to_read }), ...(props.stage === undefined ? {} : { stage: props.stage }) })) }) }) }));
const delivered = { glyph: 'check_check', named: system.the_stages.delivered };
const waiting = { glyph: 'clock', named: system.the_stages.waiting };
/** The home as a list of chats: a face, a name, the last message, its hour, the unread; the credit under it. */
export const a_list_of_chats = {
    render: () => (_jsxs("div", { class: "gallery-place", children: [_jsxs(List, { label: words.contacts, children: [_jsx(AChatRow, { ...rows.to_read, to_read: 2 }), _jsx(AChatRow, { ...rows.mine, stage: delivered }), _jsx(AChatRow, { ...rows.waiting, stage: waiting }), _jsx(PersonRow, { name: rows.not_yet.name, face: _jsx(Face, { name: rows.not_yet.name, of: the_bond_of('Elena') }), line: rows.not_yet.line, opens: nothing }), _jsx(PersonRow, { name: rows.no_chat.name, face: _jsx(Face, { name: rows.no_chat.name, of: the_bond_of('Franco') }), line: rows.no_chat.line, opens: nothing }), _jsx(AChatRow, { ...rows.long, to_read: 120 })] }), _jsx(Credit, { children: system.the_credit })] })),
};
/** The rows the kernel draws alone: a name; a name and a line; with an hour and a badge of its own. */
export const the_rows_of_people = {
    render: () => (_jsx("div", { class: "gallery-place", children: _jsxs(List, { label: words.contacts, children: [_jsx(PersonRow, { name: "Anna", face: _jsx(Face, { name: "Anna", of: the_bond_of('Anna') }), opens: nothing }), _jsx(PersonRow, { name: "Bruno", face: _jsx(Face, { name: "Bruno", of: the_bond_of('Bruno') }), line: rows.not_yet.line, opens: nothing }), _jsx(PersonRow, { name: "Carla", face: _jsx(Face, { name: "Carla", of: the_bond_of('Carla') }), meta: rows.to_read.at, line: rows.to_read.line, end: _jsx(Badge, { count: 2, named: system.to_read(2) }), attend: true, opens: nothing })] }) })),
};
export const a_person_s_row_in_its_states = {
    render: () => (_jsx(InItsStates, { states: ['rest', 'hover', 'pressed', 'focus'], children: () => (_jsx(List, { children: _jsx(PersonRow, { name: "Bruno", face: _jsx(Face, { name: "Bruno", of: the_bond_of('Bruno') }), line: rows.not_yet.line, opens: nothing }) })) })),
};
