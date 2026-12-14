import { jsx as _jsx } from "preact/jsx-runtime";
// EmptyState (WEB-27, UX-R35): the home with no contacts, Cumino's head and
// the one gesture; a place with nothing to fix, a glyph and no gesture.
import { EmptyState, Gesture } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
const system = the_gallery.samples.the_system;
const nothing = { does: 'taps', taps: () => undefined };
export default { title: 'Design/Empty state', component: EmptyState };
export const no_contacts_yet = {
    render: () => (_jsx(EmptyState, { title: system.no_contacts, gestures: _jsx(Gesture, { kind: "primary", label: system.new_contact, glyph: "user_plus", does: nothing }), children: system.no_contacts_yet })),
};
export const nothing_to_fix = {
    render: () => (_jsx(EmptyState, { title: system.nothing_to_fix, picture: "circle_check", children: system.nothing_to_fix_yet })),
};
