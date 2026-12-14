import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { Icon } from "./icon.js";
import { Logo } from "./logo.js";
export const EmptyState = (props) => (_jsxs("div", { class: "empty-state", children: [_jsx("div", { "data-part": "picture", children: props.picture === undefined ? (_jsx(Logo, { kind: "in_one_colour" })) : (_jsx(Icon, { glyph: props.picture, size: "huge" })) }), _jsx("h2", { children: props.title }), props.children !== undefined && _jsx("p", { children: props.children }), props.gestures !== undefined && _jsx("div", { "data-part": "gestures", children: props.gestures })] }));
