import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The colours (WEB-26, WEB-34): every colour by its role, in Roano and in
// Lavagna, each pair of an ink and its ground with the contrast measured
// where it is drawn (`APairMeasured`): 4.5:1 a text, 3:1 a graphic or an
// edge, as `pnpm contrast` proves them.
import { the_colours_of_a_face } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
import { APairMeasured } from "../a_pair_measured.js";
const what = the_gallery.samples.the_system.what_it_is_for;
export default { title: 'Foundations/Colour', component: undefined };
const the_papers = ['paper', 'paper-raised', 'paper-sunken', 'paper-floating'];
export const the_grounds_and_the_inks = {
    render: () => (_jsxs("ul", { class: "gallery-tokens", children: [the_papers.map((ground) => (_jsx(APairMeasured, { ground: ground }, ground))), the_papers.flatMap((ground) => ['ink', 'ink-soft', 'ink-faint'].map((ink) => (_jsx(APairMeasured, { ink: ink, ground: ground, at_least: 4.5 }, `${ink}-${ground}`)))), ['paper', 'paper-raised', 'paper-floating'].map((ground) => (_jsx(APairMeasured, { ink: "roan-edge", ground: ground, at_least: 3, children: what.an_edge }, ground))), _jsx(APairMeasured, { ink: "roan-line", ground: "paper", children: what.a_line }), _jsx(APairMeasured, { ink: "focus", ground: "paper", at_least: 3, children: what.the_ring })] })),
};
export const cumin_the_one_accent = {
    render: () => (_jsxs("ul", { class: "gallery-tokens", children: [_jsx(APairMeasured, { ink: "on-cumin", ground: "cumin", at_least: 4.5, children: what.on_cumin }), _jsx(APairMeasured, { ink: "cumin", ground: "paper", at_least: 3, children: what.cumin_on_the_page }), _jsx(APairMeasured, { ink: "cumin", ground: "paper-raised", at_least: 3, children: what.cumin_on_raised_paper }), the_papers.map((ground) => (_jsx(APairMeasured, { ink: "cumin-ink", ground: ground, at_least: 4.5, children: what.cumin_as_ink }, ground))), _jsx(APairMeasured, { ink: "ink", ground: "cumin-tint", at_least: 4.5, children: what.her_bubble }), _jsx(APairMeasured, { ink: "ink-soft", ground: "cumin-tint", at_least: 4.5, children: what.an_hour }), _jsx(APairMeasured, { ink: "logo-ear", ground: "logo-ground", at_least: 3, children: what.the_logo })] })),
};
export const how_things_stand = {
    render: () => (_jsxs("ul", { class: "gallery-tokens", children: [['done', 'waiting', 'fault', 'info'].flatMap((state) => [
                _jsx(APairMeasured, { ink: state, ground: "paper", at_least: 4.5 }, state),
                _jsx(APairMeasured, { ink: state, ground: `${state}-tint`, at_least: 4.5 }, `${state}-tint`),
                _jsx(APairMeasured, { ink: "ink", ground: `${state}-tint`, at_least: 4.5 }, `${state}-ink`),
            ]), _jsx(APairMeasured, { ink: "danger", ground: "paper", at_least: 4.5, children: what.what_deletes })] })),
};
export const the_hue_of_an_extension = {
    render: () => (_jsxs("ul", { class: "gallery-tokens", children: [_jsx(APairMeasured, { ink: "extension-ink", ground: "paper", at_least: 4.5, children: what.the_marks_words }), _jsx(APairMeasured, { ink: "extension-ink", ground: "extension-raised", at_least: 4.5, children: what.an_action }), _jsx(APairMeasured, { ink: "extension-edge", ground: "paper", at_least: 3, children: what.the_line_beside }), _jsx(APairMeasured, { ink: "ink", ground: "extension-paper", at_least: 4.5 })] })),
};
export const the_colours_of_a_conversation = {
    render: () => (_jsx("ul", { class: "gallery-tokens", children: ['bubble-mine', 'bubble-theirs'].flatMap((ground) => [
            _jsx(APairMeasured, { ink: "ink", ground: ground, at_least: 4.5 }, ground),
            _jsx(APairMeasured, { ink: "ink-soft", ground: ground, at_least: 4.5 }, `${ground}-soft`),
            _jsx(APairMeasured, { ink: "fault", ground: ground, at_least: 4.5 }, `${ground}-fault`),
        ]) })),
};
export const the_eight_colours_of_a_face = {
    render: () => (_jsx("ul", { class: "gallery-tokens", children: the_colours_of_a_face.map((colour) => (_jsx(APairMeasured, { ink: "on-face", ground: `face-${colour}`, at_least: 4.5 }, colour))) })),
};
