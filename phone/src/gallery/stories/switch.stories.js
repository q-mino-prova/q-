import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Switch (WEB-27): off, on, with a detail, inert; in its states.
import { Switch } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { InItsStates } from "../in_its_states.js";
const system = the_gallery.samples.the_system;
const nothing = () => undefined;
export default { title: 'Design/Switch', component: Switch };
export const the_switches = {
    render: () => (_jsxs("div", { class: "gallery-column", children: [_jsx(Switch, { label: system.ping_pong_with('Bruno'), on: false, turns: nothing }), _jsx(Switch, { label: system.messages_with('Bruno'), detail: system.you_can_write_to_each_other, on: true, turns: nothing }), _jsx(Switch, { label: system.messages_with('Carla'), on: true, inert: true, turns: nothing })] })),
};
export const a_switch_in_its_states = {
    render: () => (_jsx(InItsStates, { states: ['rest', 'hover', 'pressed', 'focus'], children: () => _jsx(Switch, { label: system.messages_with('Bruno'), on: true, turns: nothing }) })),
};
