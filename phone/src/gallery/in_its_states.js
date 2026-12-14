import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { the_gallery } from "../texts/index.js";
const words = the_gallery.samples.the_system.the_states;
const every_state = ['rest', 'hover', 'pressed', 'focus', 'off', 'waiting'];
export const InItsStates = (props) => (_jsx("ul", { class: "gallery-states", children: (props.states ?? every_state).map((state) => (_jsxs("li", { children: [_jsx("span", { "data-shows": state, children: props.children(state) }), _jsx("small", { children: words[state] })] }, state))) }));
