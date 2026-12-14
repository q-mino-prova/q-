import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Switch (WEB-27, UX-R24): something that is on or off, turned at once and
// by one tap (an extension, an offer to a contact): its words at the
// start, a detail under them, the switch at the end; the whole line is her
// target. It says whether it is on (`role="switch"`), and tells her turn;
// what it turns is the screen's (UI-1). Inert, it is drawn and does
// nothing (what it asked is in progress). [Q, C, 13 Dec 2026]
export const Switch = (props) => (_jsxs("label", { class: "switch", "data-state": props.on ? 'on' : 'off', children: [_jsxs("span", { "data-part": "words", children: [_jsx("span", { "data-part": "label", children: props.label }), props.detail !== undefined && _jsx("small", { "data-part": "detail", children: props.detail })] }), _jsx("input", { type: "checkbox", role: "switch", checked: props.on, disabled: props.inert === true, onChange: (event) => {
                props.turns(event.currentTarget.checked);
            } })] }));
