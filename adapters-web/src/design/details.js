import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { Icon } from "./icon.js";
export const Details = (props) => (_jsxs("details", { class: "details", open: props.open === true, children: [_jsxs("summary", { children: [_jsx("h2", { children: props.title }), _jsx(Icon, { glyph: "chevron_down" })] }), _jsx("div", { "data-part": "content", children: props.children })] }));
