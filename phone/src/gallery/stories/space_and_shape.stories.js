import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The spaces, the measures, the radii and the glyphs' sizes (WEB-34), each
// drawn as itself over its name.
import { Icon } from '@q-mino/adapters-web/design';
export default { title: 'Foundations/Space and shape', component: undefined };
const the_spaces = ['space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6', 'space-7'];
const the_measures = ['tap', 'bar', 'row', 'gutter'];
const the_radii = ['radius-xs', 'radius-s', 'radius-m', 'radius-l', 'radius-xl', 'radius-round'];
const the_sizes_of_a_glyph = [
    ['small', 'glyph-s'],
    ['medium', 'glyph-m'],
    ['large', 'glyph-l'],
    ['huge', 'glyph-xl'],
];
export const the_spaces_between = {
    render: () => (_jsx("ul", { class: "gallery-shapes", children: the_spaces.map((name) => (_jsxs("li", { children: [_jsx("span", { "data-part": "space", style: { inlineSize: `var(--${name})` } }), _jsxs("code", { children: ["--", name] })] }, name))) })),
};
export const the_measures_of_a_screen = {
    render: () => (_jsx("ul", { class: "gallery-shapes", children: the_measures.map((name) => (_jsxs("li", { children: [_jsx("span", { "data-part": "shape", style: { inlineSize: `var(--${name})`, blockSize: `var(--${name})` } }), _jsxs("code", { children: ["--", name] })] }, name))) })),
};
export const the_radii_of_a_corner = {
    render: () => (_jsx("ul", { class: "gallery-shapes", children: the_radii.map((name) => (_jsxs("li", { children: [_jsx("span", { "data-part": "shape", style: { borderRadius: `var(--${name})` } }), _jsxs("code", { children: ["--", name] })] }, name))) })),
};
export const the_sizes_of_a_glyph_drawn = {
    render: () => (_jsx("ul", { class: "gallery-shapes", children: the_sizes_of_a_glyph.map(([size, name]) => (_jsxs("li", { children: [_jsx(Icon, { glyph: "handshake", size: size }), _jsxs("code", { children: ["--", name] })] }, size))) })),
};
