import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Face (WEB-27): the eight colours, each person her own; the sizes; a face
// she taps, in its states; a name not given.
import { Face } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { the_bond_of } from "../the_people.js";
import { InItsStates } from "../in_its_states.js";
const system = the_gallery.samples.the_system;
export default { title: 'Design/Face', component: Face };
export const each_person_her_colour = {
    render: () => (_jsx("p", { class: "gallery-row", children: system.people.map((name) => (_jsx(Face, { name: name, of: the_bond_of(name) }, name))) })),
};
export const the_sizes_of_a_face = {
    render: () => (_jsxs("p", { class: "gallery-row", children: [_jsx(Face, { name: "Bruno", of: the_bond_of('Bruno'), size: "small" }), _jsx(Face, { name: "Bruno", of: the_bond_of('Bruno') }), _jsx(Face, { name: "Bruno", of: the_bond_of('Bruno'), size: "large" })] })),
};
export const a_face_she_taps = {
    render: () => (_jsx(InItsStates, { states: ['rest', 'hover', 'pressed', 'focus'], children: () => (_jsx(Face, { name: "Carla", of: the_bond_of('Carla'), opens: { label: system.open_the_card_of('Carla'), taps: () => undefined } })) })),
};
export const a_face_with_no_name = {
    render: () => _jsx(Face, { name: "", of: "nobody" }),
};
