import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Logo, Logotype, Signature (WEB-27, PWA-7): Cumino's logo as the pages draw
// it. `Logo` is the head, in its colours on its ground of cumin (a tile, as
// the installed icon) or in one colour, that of its text, on what is behind
// it; `Logotype` is the word «Cumino», in the colour of its text, the seed
// on its i in cumin; `Signature` is the two side by side. The shapes are
// `adapters-common`'s data (the icons and the relay's page draw the same);
// the colours are the look's, by part (`components.css`). Decorative unless
// it is named. [Q, C, 14 Dec 2026]
import { the_ground_of_the_logo, the_grid_of_the_logo, the_head, the_logotype, the_place_of_the_head, the_shapes_at, } from '@q-mino/adapters-common';
const Shape = (props) => {
    const shape = props.shape;
    switch (shape.shape) {
        case 'area':
            return _jsx("path", { "data-part": shape.part, d: shape.d });
        case 'line':
            return (_jsx("path", { "data-part": shape.part, "data-shape": "line", d: shape.d, "stroke-width": shape.width }));
        case 'dot':
            return _jsx("circle", { "data-part": shape.part, cx: shape.cx, cy: shape.cy, r: shape.r });
    }
};
/** A name for a screen reader, or none: a picture beside its word is decoration. */
const named = (name) => name === undefined
    ? { 'aria-hidden': 'true' }
    : { role: 'img', 'aria-label': name };
export const Logo = (props) => {
    const kind = props.kind ?? 'in_its_colours';
    const size = props.size ?? 'medium';
    const side = the_grid_of_the_logo;
    // The fine shapes only where it is large; in one colour never: they would be holes too small to read.
    const shapes = the_shapes_at(props.head ?? the_head, size === 'small' || kind === 'in_one_colour' ? 'small' : 'large');
    return (_jsxs("svg", { class: "logo", "data-kind": kind, "data-size": size, viewBox: `0 0 ${String(side)} ${String(side)}`, focusable: "false", ...named(props.named), children: [kind === 'in_its_colours' && (_jsx("rect", { "data-part": "ground", width: side, height: side, rx: the_ground_of_the_logo.tile.corner })), _jsx("g", { ...(kind === 'in_its_colours'
                    ? { transform: the_place_of_the_head(the_ground_of_the_logo.tile.scale) }
                    : {}), children: shapes.map((shape, at) => (_jsx(Shape, { shape: shape }, at))) })] }));
};
export const Logotype = (props) => {
    const seed = the_logotype.seed;
    return (_jsxs("svg", { class: "logotype", "data-size": props.size ?? 'medium', viewBox: `0 0 ${String(the_logotype.width)} ${String(the_logotype.height)}`, focusable: "false", ...named(props.named), children: [_jsx("path", { "data-part": "word", d: the_logotype.d, "stroke-width": the_logotype.line }), _jsx("ellipse", { "data-part": "seed", cx: seed.cx, cy: seed.cy, rx: seed.rx, ry: seed.ry, transform: `rotate(${String(seed.turned)} ${String(seed.cx)} ${String(seed.cy)})` })] }));
};
export const Signature = (props) => (_jsxs("span", { class: "signature", "data-size": props.size ?? 'medium', role: "img", "aria-label": props.named, children: [_jsx(Logo, { kind: props.kind ?? 'in_its_colours', size: props.size ?? 'medium' }), _jsx(Logotype, { size: props.size ?? 'medium' })] }));
