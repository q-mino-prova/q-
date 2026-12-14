import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The type (WEB-26, WEB-34): the system's faces, by role and not by size
// (display, title, body, detail, label, caption), three weights; and the
// three sizes of the text she may choose, which every role follows.
import { the_gallery } from "../../texts/index.js";
const words = the_gallery.samples.the_system;
export default { title: 'Foundations/Type', component: undefined };
const the_roles = [
    ['display', 'weight-display', 'line-tight'],
    ['title', 'weight-strong', 'line-tight'],
    ['body', 'weight-regular', 'line'],
    ['detail', 'weight-regular', 'line-snug'],
    ['label', 'weight-strong', 'line-tight'],
    ['caption', 'weight-regular', 'line-snug'],
];
const TheRoles = () => (_jsx("div", { class: "gallery-type", children: the_roles.map(([role, weight, line]) => (_jsxs("p", { children: [_jsx("span", { style: {
                    fontSize: `var(--text-${role})`,
                    fontWeight: `var(--${weight})`,
                    lineHeight: `var(--${line})`,
                }, children: words.the_roles[role] }), _jsxs("code", { children: ["--text-", role, " \u00B7 --", weight, " \u00B7 --", line] })] }, role))) }));
export const the_roles_of_the_type = { render: () => _jsx(TheRoles, {}) };
export const the_faces = {
    render: () => (_jsxs("div", { class: "gallery-type", children: [_jsxs("p", { children: [_jsx("span", { children: words.a_sentence }), _jsx("code", { children: "--font" })] }), _jsxs("p", { children: [_jsx("span", { style: { fontFamily: 'var(--font-fixed)' }, children: "relay.example \u00B7 0.1.0" }), _jsx("code", { children: "--font-fixed" })] })] })),
};
export const the_text_large = {
    render: () => (_jsx("div", { "data-text-size": "large", children: _jsx(TheRoles, {}) })),
};
export const the_text_larger = {
    render: () => (_jsx("div", { "data-text-size": "larger", children: _jsx(TheRoles, {}) })),
};
