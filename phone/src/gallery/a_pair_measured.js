import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// A pair of tokens measured where it is drawn (WEB-34): an ink on a ground,
// as the frame's theme resolves them (`light-dark()`), with WCAG's ratio of
// their relative luminances, read from the swatch itself once drawn; so the
// gallery shows what `pnpm contrast` proves, in Roano and in Lavagna, and
// never a number written by hand. In a DOM of test, where nothing is
// computed, it says so. [Q, C, 13 Dec 2026]
import { useSignal } from '@preact/signals';
import { useEffect, useRef } from 'preact/hooks';
import { the_gallery } from "../texts/index.js";
const words = the_gallery.samples.the_system;
/** The channels of a colour as the browser computes it (`rgb(r, g, b)`, `rgb(r g b / a)`, `color(srgb r g b)`); none if it gives another form. */
const the_channels_of = (colour) => {
    const numbers = [...colour.matchAll(/-?\d*\.?\d+(?:e-?\d+)?/g)].map((match) => Number(match[0]));
    const [r, g, b] = numbers;
    if (r === undefined || g === undefined || b === undefined)
        return undefined;
    return colour.startsWith('color(') ? [r * 255, g * 255, b * 255] : [r, g, b];
};
/** WCAG's relative luminance of an sRGB colour. */
const luminance = (channels) => {
    const [r, g, b] = channels.map((channel) => {
        const part = channel / 255;
        return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
};
/** WCAG's contrast ratio of two colours as the browser computes them; none if either is not read. */
export const the_ratio_of = (one, other) => {
    const [a, b] = [the_channels_of(one), the_channels_of(other)];
    if (a === undefined || b === undefined)
        return undefined;
    const [lighter = 0, darker = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (lighter + 0.05) / (darker + 0.05);
};
/**
 * A row of a table of tokens: the swatch (the ink on the ground, or the
 * ground alone), their names, what the pair is for, and the ratio measured
 * against what it must reach (4.5 for a text, 3 for a graphic).
 */
export const APairMeasured = (props) => {
    const ratio = useSignal(undefined);
    const the_swatch = useRef(null);
    useEffect(() => {
        const swatch = the_swatch.current;
        if (swatch === null || props.ink === undefined)
            return;
        const computed = getComputedStyle(swatch);
        ratio.value = the_ratio_of(computed.color, computed.backgroundColor);
    }, []);
    const measured = ratio.value;
    return (_jsxs("li", { children: [_jsx("span", { "data-part": "swatch", ref: the_swatch, style: {
                    backgroundColor: `var(--${props.ground})`,
                    color: props.ink === undefined ? undefined : `var(--${props.ink})`,
                }, children: props.ink !== undefined && 'Aa' }), _jsxs("span", { "data-part": "names", children: [_jsx("code", { children: props.ink === undefined
                            ? `--${props.ground}`
                            : `--${props.ink} ${words.on(`--${props.ground}`)}` }), props.children !== undefined && _jsx("small", { children: props.children })] }), props.at_least !== undefined && (_jsx("span", { "data-part": "ratio", "data-state": measured !== undefined && measured < props.at_least ? 'under' : 'fine', children: measured === undefined ? words.not_measured : `${measured.toFixed(1)}:1` }))] }));
};
