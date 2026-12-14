import { jsx as _jsx } from "preact/jsx-runtime";
// Why (WEB-27): the reason of a fault, whole, as the machine wrote it,
// folded under its title («Perché»): sober, there for whom asks, never in
// her way. A `Details` whose content is of the fixed pitch.
// [Q, C, 24 Nov 2026]
import { Details } from "./details.js";
export const Why = (props) => (_jsx(Details, { title: props.title, children: _jsx("pre", { class: "why", children: props.message }) }));
