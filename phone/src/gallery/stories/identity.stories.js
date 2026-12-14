import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The identity (PWA-7): the proposals of the logo, the one chosen at every
// size, in its colours and in one, the logotype and the signature, the
// icons as files (the maskable one cut to a circle and to a squircle, as a
// launcher cuts it), and the space kept around. [Q, C, 14 Dec 2026]
import { Logo, Logotype, Signature } from '@q-mino/adapters-web/design';
import { the_head } from '@q-mino/adapters-common';
import { the_gallery } from "../../texts/index.js";
import { from_the_front, in_chalk, in_profile } from "./the_proposals.js";
const words = the_gallery.samples.the_identity;
/** A logo at a size in pixels, whatever the story's text size. */
const at = (pixels) => ({ '--logo-size': `${String(pixels)}px` });
const the_proposals = [
    [words.proposals.listening, the_head],
    [words.proposals.from_the_front, from_the_front],
    [words.proposals.in_profile, in_profile],
    [words.proposals.in_chalk, in_chalk],
];
export default { title: 'Design/Identity', component: Logo };
/** The four heads drawn, the chosen one first: large, small, and in one colour. */
export const the_proposals_of_the_logo = {
    render: () => (_jsx("ul", { class: "gallery-identity", "data-part": "proposals", children: the_proposals.map(([name, head]) => (_jsxs("li", { children: [_jsxs("span", { class: "gallery-row", children: [_jsx("span", { style: at(112), children: _jsx(Logo, { head: head, size: "large" }) }), _jsx("span", { style: at(40), children: _jsx(Logo, { head: head, size: "small" }) }), _jsx("span", { style: at(20), children: _jsx(Logo, { head: head, size: "small" }) }), _jsx("span", { style: at(56), children: _jsx(Logo, { head: head, kind: "in_one_colour" }) })] }), _jsx("small", { children: name })] }, name))) })),
};
/** The logo in its colours from a tab's 16 px to the welcome's: the fine shapes from 48 px up. */
export const the_logo_at_every_size = {
    render: () => (_jsxs("p", { class: "gallery-row gallery-identity", "data-part": "sizes", children: [[16, 24, 32].map((pixels) => (_jsx("span", { style: at(pixels), children: _jsx(Logo, { size: "small" }) }, pixels))), [48, 72, 96, 160].map((pixels) => (_jsx("span", { style: at(pixels), children: _jsx(Logo, { size: "large" }) }, pixels)))] })),
};
/** In one colour, that of its text: on the paper, on a raised paper told to it, in the soft ink. */
export const the_logo_in_one_colour = {
    render: () => (_jsxs("div", { class: "gallery-identity", "data-part": "one-colour", children: [_jsx("p", { class: "gallery-row", children: [16, 24, 32, 48, 96].map((pixels) => (_jsx("span", { style: at(pixels), children: _jsx(Logo, { kind: "in_one_colour" }) }, pixels))) }), _jsxs("p", { class: "gallery-row", "data-part": "raised", children: [_jsx(Logo, { kind: "in_one_colour", size: "small" }), _jsx(Logo, { kind: "in_one_colour" })] }), _jsxs("p", { class: "gallery-row", "data-part": "soft", children: [_jsx(Logo, { kind: "in_one_colour", size: "small" }), _jsx(Logo, { kind: "in_one_colour" }), _jsx(Logo, { kind: "in_one_colour", size: "large" })] })] })),
};
/** The word «Cumino», and the signature: the logo beside it, small, medium and large. */
export const the_logotype_and_the_signature = {
    render: () => (_jsxs("div", { class: "gallery-identity", "data-part": "signatures", children: [_jsxs("p", { class: "gallery-row", children: [_jsx(Logotype, { size: "small", named: "Cumino" }), _jsx(Logotype, { named: "Cumino" }), _jsx(Logotype, { size: "large", named: "Cumino" })] }), _jsx("p", { children: _jsx(Signature, { size: "small", named: "Cumino" }) }), _jsx("p", { children: _jsx(Signature, { named: "Cumino" }) }), _jsx("p", { children: _jsx(Signature, { size: "large", named: "Cumino" }) }), _jsx("p", { children: _jsx(Signature, { kind: "in_one_colour", named: "Cumino" }) })] })),
};
/** The files of the installed app: the icon, the maskable one whole and as a launcher cuts it, the one in one colour as a launcher tints it, iOS's, the favicon. */
export const the_icons = {
    render: () => (_jsxs("ul", { class: "gallery-identity", "data-part": "icons", children: [_jsxs("li", { children: [_jsx("img", { src: "./icon-512.png", alt: "", width: "96", height: "96" }), _jsx("img", { src: "./icon-192.png", alt: "", width: "48", height: "48" }), _jsx("small", { children: words.icons.any })] }), _jsxs("li", { children: [_jsx("img", { src: "./icon-maskable-512.png", alt: "", width: "96", height: "96" }), _jsx("img", { src: "./icon-maskable-512.png", alt: "", width: "96", height: "96", "data-cut": "circle" }), _jsx("img", { src: "./icon-maskable-512.png", alt: "", width: "96", height: "96", "data-cut": "squircle" }), _jsx("img", { src: "./icon-maskable-512.png", alt: "", width: "48", height: "48", "data-cut": "circle" }), _jsx("small", { children: words.icons.maskable })] }), _jsxs("li", { children: [_jsx("span", { "data-part": "tinted", children: _jsx("img", { src: "./icon-monochrome-512.png", alt: "", width: "96", height: "96" }) }), _jsx("small", { children: words.icons.monochrome })] }), _jsxs("li", { children: [_jsx("img", { src: "./apple-touch-icon.png", alt: "", width: "90", height: "90", "data-cut": "squircle" }), _jsx("small", { children: words.icons.apple })] }), _jsxs("li", { children: [_jsx("img", { src: "./favicon.svg", alt: "", width: "16", height: "16" }), _jsx("img", { src: "./favicon.svg", alt: "", width: "32", height: "32" }), _jsx("small", { children: words.icons.favicon })] })] })),
};
/** The space kept free around the logo and the signature: a quarter of the logo's side, on every side. */
export const the_space_around = {
    render: () => (_jsxs("div", { class: "gallery-identity", "data-part": "space", children: [_jsx("span", { "data-part": "kept", children: _jsx(Logo, { size: "large" }) }), _jsx("span", { "data-part": "kept", children: _jsx(Signature, { named: "Cumino" }) })] })),
};
