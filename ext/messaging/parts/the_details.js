import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "preact/jsx-runtime";
import { useEffect, useRef } from 'preact/hooks';
import { the_words_of_the_chat as words } from "../texts/it.js";
import { Glyph } from "./glyphs.js";
import { the_stage_said_whole, when_in_words } from "./in_words.js";
import { it_may_be_sent_again } from "./what_it_reads.js";
// The details of a message (MSG-6, MSG-13; UX-R8; U5): what rises from the
// bottom at her tap on a bubble, the look's `sheet` (WEB-35), a `<dialog>`
// the part draws itself (GR-10). Theirs: what her node can tell of it (when
// her phone received it, the time its letter declares, whose signature,
// which mailbox). Hers: where it stands, said whole, when she wrote it and
// when her phone learned its stage; «Invia di nuovo» when it did not arrive
// (the same text, a message of its own). «Copia il testo» for both. A tap
// outside, Escape and Android's back close it. It holds the page when the
// conversation does (its slot in the top layer); in the gallery's page of
// many stories it is drawn in its frame.
// [Q, C, 14 Dec 2026] Rejected: the annotations inside the bubble (M5's:
// the bubble grew and pushed the conversation, its gesture a line of 24 px,
// UX-R8, UX-R30); «Invia di nuovo» under every message not delivered (five
// pills in a row, more ink than the messages, UX-R6).
/** Whether an element is in the top layer, under a popover shown: the conversation on the whole screen of the app. */
const in_the_top_layer = (element) => {
    try {
        return element.closest(':popover-open') !== null;
    }
    catch {
        // A browser, or a test's page, that does not know the popovers: none is shown.
        return false;
    }
};
export const TheDetails = (props) => {
    const its = words.the_details;
    const message = props.message;
    const whose = message.whose;
    const the_dialog = useRef(null);
    const closes = useRef(props.closes);
    closes.current = props.closes;
    useEffect(() => {
        const dialog = the_dialog.current;
        if (dialog === null)
            return;
        const cancelled = (event) => {
            event.preventDefault();
            closes.current();
        };
        // A tap on what is under the sheet reaches the dialog itself, not what it holds.
        const tapped = (event) => {
            if (event.target === dialog)
                closes.current();
        };
        dialog.addEventListener('cancel', cancelled);
        dialog.addEventListener('click', tapped);
        if (in_the_top_layer(dialog))
            dialog.showModal();
        else
            dialog.show();
        return () => {
            dialog.removeEventListener('cancel', cancelled);
            dialog.removeEventListener('click', tapped);
            if (dialog.open)
                dialog.close();
        };
    }, []);
    return (_jsxs("dialog", { class: "sheet", "data-part": "details", "aria-label": its.title, ref: the_dialog, children: [_jsx("h2", { tabIndex: -1, autofocus: true, children: its.title }), _jsx("p", { "data-part": "quoted", "data-whose": whose.whose, children: message.text }), _jsx("dl", { "data-part": "annotations", children: whose.whose === 'theirs' ? (_jsxs(_Fragment, { children: [_jsx("dt", { children: its.received }), _jsx("dd", { children: its.received_by(when_in_words(message.at, props.phone)) }), _jsx("dt", { children: its.declared }), _jsx("dd", { children: its.declared_by(when_in_words(whose.declared_at, props.phone)) }), _jsx("dt", { children: its.signature }), _jsx("dd", { children: its.signature_valid }), _jsx("dt", { children: its.mailbox }), _jsx("dd", { children: its.the_bond_s_mailbox })] })) : (_jsxs(_Fragment, { children: [_jsx("dt", { children: its.stage }), _jsx("dd", { children: the_stage_said_whole(whose.stage, props.offline) }), _jsx("dt", { children: its.written }), _jsx("dd", { children: when_in_words(message.at, props.phone) }), 'at' in whose.stage && (_jsxs(_Fragment, { children: [_jsx("dt", { children: its.learned }), _jsx("dd", { children: its.learned_by(when_in_words(whose.stage.at, props.phone)) })] }))] })) }), _jsxs("div", { "data-part": "gestures", children: [whose.whose === 'mine' && it_may_be_sent_again(whose.stage) && (_jsxs("button", { type: "button", class: "gesture", "data-kind": "primary", "data-shape": "words", "data-state": "ready", "data-part": "send-again", onClick: props.sends_again, children: [_jsx(Glyph, { glyph: "rotate" }), _jsx("span", { "data-part": "words", children: its.send_again })] })), _jsxs("button", { type: "button", class: "gesture", "data-kind": "secondary", "data-shape": "words", "data-state": "ready", "data-part": "copy", onClick: props.copies, children: [_jsx(Glyph, { glyph: "copy" }), _jsx("span", { "data-part": "words", children: its.copy })] })] })] }));
};
