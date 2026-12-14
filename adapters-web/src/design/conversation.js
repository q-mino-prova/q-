import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { Icon } from "./icon.js";
export const Conversation = (props) => (_jsx("ol", { class: "conversation", "aria-label": props.label, children: props.children }));
export const ConversationLine = (props) => (_jsx("li", { class: "conversation-line", "data-kind": props.kind, children: props.children }));
export const Bubble = (props) => {
    const stage = props.stage;
    const opens = props.opens;
    return (_jsxs("li", { class: "bubble", "data-whose": props.whose, "data-tail": props.tail === true ? 'yes' : 'no', "data-state": stage?.fault === true ? 'fault' : 'fine', children: [_jsx("p", { "data-part": "text", children: props.children }), _jsxs("p", { "data-part": "meta", children: [stage?.in_words === true && _jsx("span", { "data-part": "stage", children: stage.named }), _jsx("time", { dateTime: props.at.iso, children: props.at.shown }), stage !== undefined && (_jsx(Icon, { glyph: stage.glyph, named: stage.in_words === true ? undefined : stage.named }))] }), opens !== undefined && (_jsx("button", { type: "button", "data-part": "opens", "aria-label": opens.label, onClick: () => {
                    opens.taps();
                } }))] }));
};
export const Composer = (props) => (_jsxs("form", { class: "composer", onSubmit: (event) => {
        event.preventDefault();
        props.sends();
    }, children: [props.note !== undefined && (_jsx("p", { "data-part": "note", "data-kind": props.note.kind, role: "status", children: props.note.text })), _jsxs("label", { "data-part": "field", children: [_jsx("span", { class: "for-a-screen-reader", children: props.label }), _jsx("textarea", { rows: 1, placeholder: props.placeholder, value: props.holds.value, disabled: props.inert === true, onInput: (event) => {
                        props.holds.types(event.currentTarget.value);
                    } })] }), _jsx("button", { type: "submit", "data-part": "send", "aria-label": props.sending, disabled: props.inert === true || props.holds.value.trim() === '', children: _jsx(Icon, { glyph: "send" }) })] }));
