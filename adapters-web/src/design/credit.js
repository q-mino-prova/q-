import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Credit (EXT-16, WEB-30, UX-R17): the kernel's mark of an extension in
// its lightest weight: a line that says, once for a place, whose are the
// parts its rows hold («Le anteprime sono di Messaggi»), under a list of
// chats, where a mark on every row would cost more than it tells. The
// puzzle glyph and the extension's hue, as every mark. In the layer
// `frame`. [Q, C, high impact: A to discuss] (13 Dec 2026)
import { Icon } from "./icon.js";
export const Credit = (props) => (_jsxs("p", { class: "credit", children: [_jsx(Icon, { glyph: "puzzle" }), _jsx("span", { children: props.children })] }));
