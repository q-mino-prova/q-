import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Conversation, ConversationLine, Bubble, Composer (WEB-27, WEB-35): a
// conversation as the whole screen draws it, under the kernel's bar; every
// bubble (hers and theirs, with and without the tail, short and long, each
// stage, what did not leave); the lines that are nobody's; the composer
// empty, written, with a note, inert.
import { Bar, Bubble, Composer, Conversation, ConversationLine, Corner, Face, Gesture, } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { the_bond_of } from "../the_people.js";
const words = the_gallery.samples;
const system = words.the_system;
const said = system.said;
const nothing = () => undefined;
const waiting = { glyph: 'clock', named: system.the_stages.waiting };
const delivered = { glyph: 'check_check', named: system.the_stages.delivered };
const not_sent = {
    glyph: 'circle_alert',
    named: system.the_stages.not_sent,
    in_words: true,
    fault: true,
};
const TheComposer = (props) => (_jsx(Composer, { label: system.a_message, placeholder: system.write_a_message, sending: system.send, holds: { value: props.value ?? '', types: nothing }, sends: nothing }));
export default { title: 'Design/Conversation', component: Conversation };
/** The whole screen of a conversation: the kernel's bar, the part's messages and its composer. */
export const a_conversation = {
    render: () => (_jsxs("div", { class: "gallery-place", "data-kind": "a_conversation", children: [_jsx(Bar, { title: "Bruno", lead: _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: words.back, glyph: "arrow_left", does: { does: 'taps', taps: nothing } }), face: _jsx(Face, { name: "Bruno", of: the_bond_of('Bruno') }), opens: nothing, end: _jsx(Corner, { label: system.whose_screen, chain: ['Messaggi'] }) }), _jsxs(Conversation, { label: system.the_conversation_with('Bruno'), children: [_jsx(ConversationLine, { kind: "day", children: system.yesterday }), _jsx(Bubble, { whose: "theirs", tail: true, at: { shown: '10:40' }, children: said.theirs_1 }), _jsx(Bubble, { whose: "mine", tail: true, at: { shown: '10:45' }, stage: delivered, children: said.mine_1 }), _jsx(Bubble, { whose: "theirs", tail: true, at: { shown: '10:52' }, children: said.theirs_2 }), _jsx(ConversationLine, { kind: "day", children: system.today }), _jsx(Bubble, { whose: "mine", tail: true, at: { shown: '09:48' }, stage: delivered, children: said.mine_2 }), _jsx(Bubble, { whose: "theirs", at: { shown: '09:54' }, children: said.theirs_3 }), _jsx(Bubble, { whose: "theirs", tail: true, at: { shown: '09:57' }, children: said.theirs_4 }), _jsx(Bubble, { whose: "mine", tail: true, at: { shown: '09:59' }, stage: { ...waiting, in_words: true }, opens: { label: system.the_details_of_a_message, taps: nothing }, children: said.mine_3 })] }), _jsx(TheComposer, {})] })),
};
export const every_bubble = {
    render: () => (_jsxs(Conversation, { label: system.the_conversation_with('Bruno'), children: [_jsx(Bubble, { whose: "theirs", at: { shown: '09:54' }, children: said.theirs_3 }), _jsx(Bubble, { whose: "theirs", tail: true, at: { shown: '09:57' }, children: said.theirs_4 }), _jsx(Bubble, { whose: "mine", at: { shown: '09:58' }, stage: delivered, children: said.mine_2 }), _jsx(Bubble, { whose: "mine", at: { shown: '09:58' }, stage: delivered, children: said.mine_long }), _jsx(Bubble, { whose: "mine", at: { shown: '09:59' }, stage: waiting, children: said.mine_3 }), _jsx(Bubble, { whose: "mine", tail: true, at: { shown: '10:02' }, stage: not_sent, children: said.mine_not_sent })] })),
};
/** A day; where the unread begin; what Cumino tells where it happens: a message that waits is not a fault. */
export const the_lines_that_are_nobody_s = {
    render: () => (_jsxs(Conversation, { label: system.the_conversation_with('Bruno'), children: [_jsx(ConversationLine, { kind: "day", children: system.today }), _jsx(Bubble, { whose: "mine", tail: true, at: { shown: '09:59' }, stage: { ...waiting, in_words: true }, children: said.mine_3 }), _jsx(ConversationLine, { kind: "told", children: system.silence }), _jsx(ConversationLine, { kind: "to_read", children: system.the_unread_begin }), _jsx(Bubble, { whose: "theirs", tail: true, at: { shown: '10:12' }, children: said.theirs_4 })] })),
};
export const the_composer_empty = { render: () => _jsx(TheComposer, {}) };
export const the_composer_written = { render: () => _jsx(TheComposer, { value: said.mine_long }) };
export const the_composer_with_a_note = {
    render: () => (_jsx(Composer, { label: system.a_message, placeholder: system.write_a_message, sending: system.send, holds: { value: said.mine_3, types: nothing }, sends: nothing, note: { kind: 'information', text: system.no_network_note } })),
};
export const the_composer_inert = {
    render: () => (_jsx(Composer, { label: system.a_message, placeholder: system.write_a_message, sending: system.send, holds: { value: '', types: nothing }, sends: nothing, inert: true })),
};
