import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { Icon } from "./icon.js";
export const Gesture = (props) => {
    const does = props.does;
    const state = props.waiting === true ? 'waiting' : props.off === true ? 'off' : 'ready';
    const alone = props.shape === 'its_glyph_alone' && props.glyph !== undefined;
    return (_jsxs("button", { class: "gesture", "data-kind": props.kind, "data-shape": alone ? 'glyph' : 'words', "data-state": state, type: does.does === 'submits' ? 'submit' : 'button', disabled: state !== 'ready', "aria-busy": state === 'waiting' ? 'true' : undefined, onClick: does.does === 'taps'
            ? () => {
                does.taps();
            }
            : undefined, children: [props.glyph !== undefined && _jsx(Icon, { glyph: props.glyph }), _jsx("span", { "data-part": "words", children: props.label }), props.badge] }));
};
