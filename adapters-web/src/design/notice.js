import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { Gesture } from "./gesture.js";
import { Icon } from "./icon.js";
const the_glyph_of = {
    information: 'info',
    waiting: 'clock',
    done: 'check',
    fault: 'circle_alert',
};
export const Notice = (props) => {
    const closes = props.closes;
    return (_jsxs("div", { class: "notice", "data-kind": props.kind, role: props.kind === 'fault' ? 'alert' : 'status', children: [_jsx(Icon, { glyph: the_glyph_of[props.kind] }), _jsxs("div", { "data-part": "text", children: [props.title !== undefined && _jsx("strong", { children: props.title }), _jsx("span", { children: props.children })] }), closes !== undefined && (_jsx("div", { "data-part": "closes", children: _jsx(Gesture, { kind: "quiet", label: closes.label, does: { does: 'taps', taps: closes.taps } }) }))] }));
};
