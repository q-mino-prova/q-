import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Slot (EXT-16, WEB-30): where a part of an extension's sits at a place of
// the kernel's screens, told the place (`place`) and what it speaks of, its
// subject (`subject`: on a bond, the contact), which it hands to the part.
// In its place, a head with its label and the gesture that takes it to the
// whole screen; on a row, no head is drawn: the gesture is the row's tap
// (MSG-15). On the whole screen (Alessandro, 24 Nov 2026), the same part
// with the same subject under a bar of the kernel's, as every screen's
// (UX-R5): the arrow that gives the screen back, who it is about (her face
// and her name), and at its end the mark of who has the screen (`Corner`:
// the chain of the marks around it). The part is never drawn anew: the
// slot itself goes to the top layer (a popover), so what the part holds
// stays as it was; it is told where it is, so that it draws a line in its
// place and a screen on the whole one (K-3, part M4 of messaging). Escape
// and Android's back give the screen back, as the browser closes a
// popover. Slots nest, a mark inside a slot's part holding slots of its
// own. Whether it is on the whole screen is a state of the look, not of
// `ui` (the MVP's plan, § 6): nothing she can do or read changes.
// [Q, C, 24 Nov 2026; the bar: Q, C, 13 Dec 2026]
import { createContext } from 'preact';
import { useSignal } from '@preact/signals';
import { useContext, useEffect, useRef } from 'preact/hooks';
import { Bar } from "./bar.js";
import { Corner } from "./corner.js";
import { Face } from "./face.js";
import { Gesture } from "./gesture.js";
import { TheMarksAround } from "./mark.js";
/**
 * Whether a slot on the whole screen takes the page's: it does in the app;
 * in the gallery, where many stories share a page, only a story shown
 * alone (WEB-28), so that one opened covers its own frame, not the gallery.
 */
export const SlotsTakeTheScreen = createContext(true);
/**
 * A slot to the top layer, after the slot around it on the whole screen if
 * there is one (a story opens both at once: the inner one first, it would
 * close as the outer one opens, a popover not inside the last one shown).
 */
const on_the_top_layer = (slot) => {
    const around = slot.parentElement?.closest('.slot[data-state="on_the_whole_screen"]');
    if (around !== null && around !== undefined && !around.matches(':popover-open')) {
        around.addEventListener('toggle', () => {
            if (slot.isConnected && slot.dataset['state'] === 'on_the_whole_screen')
                on_the_top_layer(slot);
        }, { once: true });
        return;
    }
    slot.showPopover();
};
export const Slot = (props) => {
    const at = useSignal(props.at_first ?? 'in_its_place');
    const moves = (to) => {
        at.value = to;
    };
    const where = at.value;
    const the_slot = useRef(null);
    const takes = useContext(SlotsTakeTheScreen);
    const around = useContext(TheMarksAround);
    const popover = takes ? 'auto' : undefined;
    // The browser gives the screen back (Escape, Android's back): the slot is in its place again.
    useEffect(() => {
        const slot = the_slot.current;
        if (slot === null || popover === undefined || !('showPopover' in slot))
            return;
        const toggled = (event) => {
            if (event instanceof ToggleEvent && event.newState === 'closed' && slot.isConnected)
                moves('in_its_place');
        };
        slot.addEventListener('toggle', toggled);
        return () => {
            slot.removeEventListener('toggle', toggled);
        };
    }, []);
    // The top layer follows where it is; after a move of hers, the focus goes to the title of the bar on the
    // whole screen (read, with no ring: UX-R32), and back in its place to the gesture that took it there.
    const shown = useRef(undefined);
    useEffect(() => {
        const slot = the_slot.current;
        if (slot === null)
            return;
        const whole = where === 'on_the_whole_screen';
        if (whole === shown.current)
            return;
        if (popover !== undefined && 'showPopover' in slot) {
            if (whole)
                on_the_top_layer(slot);
            else if (shown.current === true)
                slot.hidePopover();
        }
        if (shown.current !== undefined)
            slot
                .querySelector(whole ? ':scope > .bar h1' : ':scope > [data-part] .gesture')
                ?.focus();
        shown.current = whole;
    }, [where]);
    const whole = where === 'on_the_whole_screen';
    const opens_the_subject = props.opens_the_subject;
    return (_jsxs("div", { class: "slot", role: "region", "aria-label": props.label, "data-place": props.place, "data-state": where, popover: popover, ref: the_slot, children: [whole ? (_jsx(Bar, { title: props.about ?? props.label, lead: _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: props.words.gives_it_back, glyph: "arrow_left", does: {
                        does: 'taps',
                        taps: () => {
                            moves('in_its_place');
                        },
                    } }), face: props.about !== undefined && props.face_of !== undefined ? (_jsx(Face, { name: props.about, of: props.face_of })) : undefined, opens: 
                // Her tap on who it is about gives the screen back first: what it opens is a screen of the kernel's, under the slot.
                opens_the_subject === undefined
                    ? undefined
                    : () => {
                        moves('in_its_place');
                        opens_the_subject();
                    }, end: _jsx(Corner, { label: props.words.who_has_the_screen, chain: around }) }, "bar")) : (_jsxs("div", { "data-part": "head", children: [_jsx("span", { "data-part": "label", children: props.label }), _jsx(Gesture, { kind: "quiet", label: props.words.takes_the_screen, glyph: "maximize_2", does: {
                            does: 'taps',
                            taps: () => {
                                moves('on_the_whole_screen');
                            },
                        } })] }, "head")), _jsx("div", { "data-part": "part", children: props.children(props.subject, where) }, "part")] }));
};
