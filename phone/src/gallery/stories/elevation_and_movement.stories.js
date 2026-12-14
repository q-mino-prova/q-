import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The elevation and the movement (WEB-34): a shadow only under what
// floats, on the paper that floats; two durations and a third, three
// curves, each moving a dot as it moves the components (none with
// `prefers-reduced-motion`).
export default { title: 'Foundations/Elevation and movement', component: undefined };
const the_shadows = ['shadow-raised', 'shadow-floating', 'shadow-lifted'];
const the_durations = ['duration-short', 'duration-medium', 'duration-long'];
const the_curves = ['ease-out', 'ease-in', 'ease-in-out'];
export const the_shadows_of_what_floats = {
    render: () => (_jsx("ul", { class: "gallery-shapes", children: the_shadows.map((name) => (_jsxs("li", { children: [_jsx("span", { "data-part": "shape", style: {
                        borderRadius: 'var(--radius-m)',
                        background: 'var(--paper-floating)',
                        boxShadow: `var(--${name})`,
                    } }), _jsxs("code", { children: ["--", name] })] }, name))) })),
};
export const the_durations_and_the_curves = {
    render: () => (_jsxs("ul", { class: "gallery-shapes", children: [the_durations.map((name) => (_jsxs("li", { children: [_jsx("span", { "data-part": "moves", style: { animationDuration: `calc(var(--${name}) * 4)` } }), _jsxs("code", { children: ["--", name, " \u00D7 4"] })] }, name))), the_curves.map((name) => (_jsxs("li", { children: [_jsx("span", { "data-part": "moves", style: { animationTimingFunction: `var(--${name})` } }), _jsxs("code", { children: ["--", name] })] }, name)))] })),
};
