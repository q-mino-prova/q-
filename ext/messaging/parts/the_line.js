import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
import { useSignal } from '@preact/signals';
import { useEffect } from 'preact/hooks';
import { the_words_of_the_chat as words } from "../texts/it.js";
import { Glyph, the_glyph_of } from "./glyphs.js";
import { when_in_a_line } from "./in_words.js";
import { a_glance_after, follows, it_went_wrong, the_version, } from "./what_it_reads.js";
// The chat in its place (MSG-7, MSG-15; part M5; drawn anew in U5, UX-R1):
// a line, as a list of chats draws it. It follows `a_chat_at_a_glance`
// while it is shown (EXT-16, K-4), again each time it is shown again (G-2:
// what it read is told anew), and tells the chat's last message: its first
// words, for hers where it stands before them (a glyph, named for a screen
// reader; what went wrong in the fault's colour), when, and how many of
// theirs are to read, in a badge. On a row of her contacts it fills the
// row's areas (WEB-35, UI-7): the hour at the end of the first line, as an
// instant, where the home reads it for its order; the last message on the
// second; the badge at its end. On a contact's screen, under the slot's
// head, the same in one line. It holds no gesture of its own: on a row the
// row's tap is the slot's, to the whole screen (MSG-15); on a contact's
// screen the slot's head. It tells the chat how many were to read, so that
// the conversation, once opened, marks where they begin.
/** How many are to read, as a badge shows it: over 99, «99+». */
const counted = (how_many) => (how_many > 99 ? '99+' : String(how_many));
/** The last message of a chat in a line: for hers, where it stands before it; then its first words. */
const TheLastMessage = (props) => {
    const last = props.glance.the_last_message;
    return (_jsxs(_Fragment, { children: [last.whose.whose === 'mine' && (_jsxs("span", { "data-part": "stage", "data-stage": last.whose.stage.stage, "data-state": it_went_wrong(last.whose.stage) ? 'fault' : 'fine', children: [_jsx("span", { class: "for-a-screen-reader", children: `${words.the_line.mine} ` }), _jsx(Glyph, { glyph: the_glyph_of(last.whose.stage), named: words.the_stages_in_a_line[last.whose.stage.stage] })] })), _jsx("span", { "data-part": "words", children: last.text })] }));
};
/** How many of theirs are to read, in a badge: the number for the eye, what it counts for a screen reader. */
const TheBadge = (props) => (_jsxs("span", { class: "badge", "data-kind": "to_attend", "data-shape": "count", children: [_jsx("span", { "aria-hidden": "true", children: counted(props.to_read) }), _jsx("span", { class: "for-a-screen-reader", children: words.the_line.to_read(props.to_read) })] }));
export const TheLine = (props) => {
    const glance = useSignal({ read: 'reading' });
    const again = useSignal(0);
    const reads = again.value;
    useEffect(() => {
        if (!props.shown)
            return;
        return follows(props.door, { use_case: 'usecase/a_chat_at_a_glance', version: the_version, input: { bond: props.bond } }, (told) => {
            const after = a_glance_after(glance.peek(), told);
            glance.value = after.glance;
            props.tells_to_read(after.glance.read === 'read' ? after.glance.glance.to_read : 0);
            if (after.then === 'reads_again')
                again.value += 1;
        });
    }, [props.shown, props.bond, reads]);
    const it = glance.value;
    const where = props.on_a_row ? 'on_a_row' : 'in_its_place';
    // On a row its pieces are the row's areas; under a slot's head, one line of its own.
    const its_class = props.on_a_row ? 'the-chat row-areas' : 'the-chat';
    switch (it.read) {
        case 'reading':
            return _jsx("p", { class: its_class, "data-where": where, "data-state": "reading" });
        case 'none':
        case 'not_read':
            return (_jsx("p", { class: its_class, "data-where": where, "data-state": it.read, children: _jsx("span", { "data-area": "line", children: _jsx("span", { "data-part": "words", children: words.the_line[it.read] }) }) }));
        case 'read': {
            const last = it.glance.the_last_message;
            const attend = it.glance.to_read > 0 ? 'yes' : 'no';
            return (_jsxs("p", { class: its_class, "data-where": where, "data-state": "read", children: [_jsx("time", { "data-area": "meta", "data-attend": attend, dateTime: last.at, children: when_in_a_line(last.at, props.phone) }), _jsx("span", { "data-area": "line", "data-attend": attend, children: _jsx(TheLastMessage, { glance: it.glance }) }), it.glance.to_read > 0 && (_jsx("span", { "data-area": "end", children: _jsx(TheBadge, { to_read: it.glance.to_read }) }))] }));
        }
    }
};
