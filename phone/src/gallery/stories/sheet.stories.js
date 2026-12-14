import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// Sheet (WEB-27, UX-R3): a choice among a few ways (a new contact: the two
// handshakes); the details of one thing (a message), with its gestures.
import { Gesture, List, Row, Sheet } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
const system = the_gallery.samples.the_system;
const nothing = () => undefined;
const taps = { does: 'taps', taps: nothing };
export default { title: 'Design/Sheet', component: Sheet };
export const a_choice_among_a_few_ways = {
    render: () => (_jsx(Sheet, { title: system.new_contact, closes: nothing, children: _jsxs(List, { children: [_jsx(Row, { title: system.the_ways[0].title, detail: system.the_ways[0].detail, glyph: "handshake", opens: nothing }), _jsx(Row, { title: system.the_ways[1].title, detail: system.the_ways[1].detail, glyph: "link", opens: nothing })] }) })),
};
export const the_details_of_one_thing = {
    render: () => (_jsx(Sheet, { title: system.the_details_of_a_message, closes: nothing, gestures: _jsxs(_Fragment, { children: [_jsx(Gesture, { kind: "primary", label: system.send_again, glyph: "refresh_cw", does: taps }), _jsx(Gesture, { kind: "secondary", label: system.copy, glyph: "copy", does: taps })] }), children: _jsx(List, { children: system.the_annotations.map(([what, how]) => (_jsx(Row, { title: what, detail: how }, what))) }) })),
};
