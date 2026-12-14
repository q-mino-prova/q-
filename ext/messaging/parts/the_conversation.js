import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
import { useSignal } from '@preact/signals';
import { useEffect, useRef } from 'preact/hooks';
import { the_words_of_the_chat as words } from "../texts/it.js";
import { Glyph, the_glyph_of } from "./glyphs.js";
import { by_whom_and_when, the_day_in_words, the_day_key } from "./in_words.js";
import { TheDetails } from "./the_details.js";
import { the_hour_of } from "./the_phone.js";
import { a_chat_after, follows, how_long_before_silence_is_told, in_its_order, invokes, it_is_told_in_words, it_went_wrong, the_version, what_is_told_of_the_wait, } from "./what_it_reads.js";
// The conversation (MSG-7, MSG-6, MSG-13; part M5; drawn anew in U5:
// UX-R5..R8, UX-R30): the chat on the whole screen, under the kernel's bar,
// as a messenger draws one, with the look's classes (WEB-35: `conversation`,
// `conversation-line`, `bubble`, `composer`, `sheet`). It follows `a_chat`
// while it is shown (K-4), again each time it is shown again (G-2: a
// message held or put aside is told at its next showing); the messages in
// the order her node filed them (MSG-5), the newest at the bottom against
// the field, the older ones a page at a time as she goes up (the read gives
// the chat whole, K-9: the pages are the drawing's). Hers at the end, theirs
// at the start, the last of a run with the tail; in each its hour and, for
// hers, where it stands as a glyph named for a screen reader, in words only
// where it tells her something (MSG-13 softened by WEB-35). Between them the
// lines that are nobody's: a day; where what she has not read begins; and,
// last, why her message waits (Cumino's silence, told where it happens).
// Her tap on a bubble opens its details in a sheet (MSG-6), where a message
// that did not arrive is sent again. The field and the round «Invia»
// (`write_a_message`), the focus kept on the field; a gesture back to the
// newest when she is up in the history. Read up to the last of theirs shown
// once it is in view (`read_a_chat`, a part acting with no tap of hers,
// EXT-16); what comes told politely to a screen reader.
/** How many messages a page shows, the newest first. */
const a_page = 50;
/** How long a passing word stays, in milliseconds (the look's `passing-word`). */
const how_long_a_passing_word_lasts = 4_000;
/** A list of messages that is at its newest end, within a finger: a reversed column, whose bottom is 0. */
const at_the_newest = (messages) => messages !== null && Math.abs(messages.scrollTop) < 48;
/** A list of messages near its oldest end, where an older page is shown. */
const near_the_oldest = (messages) => messages.scrollHeight - messages.clientHeight - Math.abs(messages.scrollTop) < 96;
/** The first words of a text, for what a screen reader is told. */
const the_first_words = (text) => text.length > 120 ? `${text.slice(0, 120)}…` : text;
/**
 * What a screen reader is told of a change of the chat (politely, as it
 * comes): a message of theirs that came, or one of hers whose stage moved
 * from on its way; nothing at the first reading.
 */
const what_is_told = (before, after) => {
    if (before.read !== 'read' || after.read !== 'read')
        return [];
    const told = [];
    for (const message of in_its_order(after.messages)) {
        const was = before.messages.get(message.message_id);
        if (message.whose.whose === 'theirs') {
            if (was === undefined)
                told.push(words.announced.theirs(the_first_words(message.text)));
        }
        else if (message.whose.stage.stage !== 'on_its_way' &&
            (was?.whose.whose !== 'mine' || was.whose.stage.stage !== message.whose.stage.stage)) {
            told.push(words.announced.mine(words.the_stages[message.whose.stage.stage], the_first_words(message.text)));
        }
    }
    return told;
};
/** Whether a message of theirs came between two readings of the chat. */
const one_of_theirs_came = (before, after) => before.read === 'read' &&
    after.read === 'read' &&
    [...after.messages.values()].some((one) => one.whose.whose === 'theirs' && !before.messages.has(one.message_id));
/** The unread of a chat as it opens: the last `to_read` of theirs, as its line told her before she opened it. */
const the_unread_of = (messages, to_read) => {
    const theirs = messages.filter((one) => one.whose.whose === 'theirs');
    const how_many = Math.min(to_read, theirs.length);
    const first = how_many > 0 ? theirs[theirs.length - how_many] : undefined;
    return first === undefined
        ? { unread: 'none' }
        : { unread: 'some', from: first.message_id, how_many };
};
/**
 * A message of the conversation, a bubble (WEB-35): who and when for a
 * screen reader, its text, its hour and, for hers, where it stands; her tap
 * on it, its details.
 */
const ABubble = (props) => {
    const message = props.message;
    const whose = message.whose;
    const in_words = whose.whose === 'mine' && it_is_told_in_words(whose.stage, props.the_last_of_hers);
    return (_jsxs("li", { class: "bubble", "data-whose": whose.whose, "data-tail": props.tail ? 'yes' : 'no', "data-state": whose.whose === 'mine' && it_went_wrong(whose.stage) ? 'fault' : 'fine', "data-stage": whose.whose === 'mine' ? whose.stage.stage : 'received', children: [_jsx("span", { class: "for-a-screen-reader", children: `${by_whom_and_when(message, props.phone)}: ` }), _jsx("p", { "data-part": "text", children: message.text }), _jsxs("p", { "data-part": "meta", children: [whose.whose === 'mine' && in_words && (_jsx("span", { "data-part": "stage", children: words.the_stages[whose.stage.stage] })), _jsx("time", { dateTime: message.at, "aria-hidden": "true", children: the_hour_of(new Date(message.at), props.phone.zone()) }), whose.whose === 'mine' && (_jsx(Glyph, { glyph: the_glyph_of(whose.stage), named: in_words ? undefined : words.the_stages[whose.stage.stage] }))] }), _jsx("button", { type: "button", "data-part": "opens", "aria-haspopup": "dialog", "aria-label": words.the_details.opens, onClick: props.opens })] }));
};
export const TheConversation = (props) => {
    const chat = useSignal({ read: 'reading' });
    const again = useSignal(0);
    const pages = useSignal(1);
    const written = useSignal('nothing');
    const opened = useSignal(undefined);
    const told = useSignal([]);
    const offline = useSignal(props.phone.offline());
    /** Up in the history, away from the newest; and whether one of theirs came meanwhile. */
    const away = useSignal('no');
    /** A word that passes at the bottom (how «Copia il testo» went). */
    const passing = useSignal(undefined);
    /** Moved when a message of hers has waited its minute, so that the conversation tells why. */
    const a_minute_passed = useSignal(0);
    const the_messages = useRef(null);
    const the_field = useRef(null);
    const the_unread_line = useRef(null);
    const read_up_to = useRef(undefined);
    const unread = useRef(undefined);
    const placed = useRef(false);
    const reads = again.value;
    // Followed while shown, again once shown again (K-4, G-2).
    useEffect(() => {
        if (!props.shown)
            return;
        return follows(props.door, { use_case: 'usecase/a_chat', version: the_version, input: { bond: props.bond } }, (heard) => {
            const before = chat.peek();
            const after = a_chat_after(before, heard);
            chat.value = after.chat;
            const said = what_is_told(before, after.chat);
            if (said.length > 0) {
                const last = told.peek().at(-1)?.key ?? 0;
                told.value = [
                    ...told.peek(),
                    ...said.map((one, at) => ({ key: last + at + 1, said: one })),
                ].slice(-4);
            }
            if (one_of_theirs_came(before, after.chat) && !at_the_newest(the_messages.current))
                away.value = 'one_came';
            if (after.then === 'reads_again')
                again.value += 1;
        });
    }, [props.shown, props.bond, reads]);
    useEffect(() => props.phone.when_the_network_changes(() => {
        offline.value = props.phone.offline();
    }), []);
    /** Read up to the last of theirs, once it is in view (MSG-7): with no tap of hers, each message once. */
    const marks_it_read = () => {
        const it = chat.peek();
        if (!props.shown || it.read !== 'read' || !at_the_newest(the_messages.current))
            return;
        const theirs = in_its_order(it.messages)
            .filter((one) => one.whose.whose === 'theirs')
            .at(-1);
        if (theirs === undefined || read_up_to.current === theirs.message_id)
            return;
        read_up_to.current = theirs.message_id;
        void invokes(props.door, {
            use_case: 'usecase/read_a_chat',
            version: the_version,
            input: { bond: props.bond, up_to: theirs.message_id },
        }).then((answered) => {
            const read = answered.answered === 'an_event' && answered.event === 'the_chat_is_read';
            if (!read && read_up_to.current === theirs.message_id)
                read_up_to.current = undefined;
        });
    };
    // As it opens: at the first of what she has not read, if it is above the screen; else at the newest.
    useEffect(() => {
        if (placed.current || chat.value.read !== 'read')
            return;
        placed.current = true;
        the_unread_line.current?.scrollIntoView({ block: 'center' });
    });
    // After each drawing: what is in view is read.
    useEffect(() => {
        marks_it_read();
    });
    /** A message written on the bond (MSG-2): from the field, which empties at once and takes its text back if it was not written; or «Invia di nuovo». */
    const writes = (text, from) => {
        if (written.peek() === 'writing' || text.trim() === '')
            return;
        written.value = 'writing';
        if (from === 'the_field')
            props.text.value = '';
        // Her own message: the conversation goes to its newest end, and nothing is unread any more.
        unread.current = { unread: 'none' };
        if (the_messages.current !== null)
            the_messages.current.scrollTop = 0;
        void invokes(props.door, {
            use_case: 'usecase/write_a_message',
            version: the_version,
            input: { bond: props.bond, text },
        }).then((answered) => {
            const is_written = answered.answered === 'an_event' && answered.event === 'the_message_is_written';
            written.value = is_written ? 'nothing' : 'not_written';
            if (!is_written && from === 'the_field' && props.text.peek() === '')
                props.text.value = text;
        });
    };
    const it = chat.value;
    const all = it.read === 'read' ? in_its_order(it.messages) : [];
    const shown = all.slice(-a_page * pages.value);
    const offline_now = offline.value;
    const text = props.text.value;
    const blank = text.trim() === '';
    // Where the unread begin, found once, as the conversation is first read.
    if (it.read === 'read')
        unread.current ??= the_unread_of(all, props.to_read);
    const the_unread = unread.current;
    const the_first_unread = the_unread?.unread === 'some' ? the_unread.from : undefined;
    const the_last_of_hers = all.findLast((one) => one.whose.whose === 'mine')?.message_id;
    // Why her message waits, told once it has waited a minute (the signal moves then).
    const minutes = a_minute_passed.value;
    const the_wait = what_is_told_of_the_wait(all, { now: props.phone.now(), offline: offline_now });
    const the_oldest_waiting = all.find((one) => one.whose.whose === 'mine' && one.whose.stage.stage === 'on_its_way');
    useEffect(() => {
        if (the_oldest_waiting === undefined)
            return;
        const waited = props.phone.now().getTime() - Date.parse(the_oldest_waiting.at);
        if (waited >= how_long_before_silence_is_told)
            return;
        const timer = setTimeout(() => {
            a_minute_passed.value += 1;
        }, how_long_before_silence_is_told - waited + 100);
        return () => {
            clearTimeout(timer);
        };
    }, [the_oldest_waiting?.message_id, minutes]);
    // A passing word goes by itself.
    const the_passing_word = passing.value;
    useEffect(() => {
        if (the_passing_word === undefined)
            return;
        const timer = setTimeout(() => {
            passing.value = undefined;
        }, how_long_a_passing_word_lasts);
        return () => {
            clearTimeout(timer);
        };
    }, [the_passing_word]);
    const the_opened = opened.value === undefined ? undefined : all.find((one) => one.message_id === opened.value);
    const content = (() => {
        switch (it.read) {
            case 'reading':
                return _jsx("p", { "data-part": "reading", children: words.the_conversation.reading });
            case 'not_read':
                return (_jsxs("div", { class: "empty-state", "data-part": "not-read", children: [_jsx("p", { children: words.the_conversation.not_read }), _jsx("div", { "data-part": "gestures", children: _jsx("button", { type: "button", class: "gesture", "data-kind": "secondary", "data-shape": "words", "data-state": "ready", "data-part": "read-again", onClick: () => {
                                    chat.value = { read: 'reading' };
                                    again.value += 1;
                                }, children: _jsx("span", { "data-part": "words", children: words.the_conversation.read_again }) }) })] }));
            case 'read':
                if (all.length === 0)
                    return (_jsxs("div", { class: "empty-state", "data-part": "none", children: [_jsx("div", { "data-part": "picture", children: _jsx(Glyph, { glyph: "message_circle", size: "huge" }) }), _jsx("h2", { children: words.the_conversation.none.title }), _jsx("p", { children: words.the_conversation.none.says })] }));
                return (_jsxs(_Fragment, { children: [shown.length < all.length && (_jsx("button", { type: "button", class: "gesture", "data-kind": "quiet", "data-shape": "words", "data-state": "ready", "data-part": "older", onClick: () => {
                                pages.value += 1;
                            }, children: _jsx("span", { "data-part": "words", children: words.the_conversation.older }) })), _jsxs("ol", { class: "conversation", "aria-label": words.the_conversation.the_list, children: [shown.flatMap((message, at) => {
                                    const before = shown[at - 1];
                                    const after = shown[at + 1];
                                    const day = the_day_key(message.at, props.phone);
                                    const a_new_day = before === undefined || the_day_key(before.at, props.phone) !== day;
                                    // The last of a run: the next is another's, of another day, or after the line of the unread.
                                    const tail = after?.whose.whose !== message.whose.whose ||
                                        the_day_key(after.at, props.phone) !== day ||
                                        the_first_unread === after.message_id;
                                    return [
                                        // A day's heading for the eye: a screen reader is told when with each message.
                                        a_new_day && (_jsx("li", { class: "conversation-line", "data-kind": "day", "aria-hidden": "true", children: the_day_in_words(message.at, props.phone) }, `day-${String(day)}`)),
                                        the_unread?.unread === 'some' && the_unread.from === message.message_id && (_jsx("li", { class: "conversation-line", "data-kind": "to_read", ref: the_unread_line, children: words.the_conversation.to_read(the_unread.how_many) }, "to-read")),
                                        _jsx(ABubble, { message: message, tail: tail, the_last_of_hers: the_last_of_hers === message.message_id, phone: props.phone, opens: () => {
                                                opened.value = message.message_id;
                                            } }, message.message_id),
                                    ];
                                }), the_wait !== 'nothing' && (_jsx("li", { class: "conversation-line", "data-kind": "told", "data-told": the_wait, children: words.told[the_wait] }, "told"))] })] }));
        }
    })();
    return (_jsxs("div", { class: "the-chat", "data-where": "on_the_whole_screen", "data-state": it.read, children: [_jsx("div", { "data-part": "messages", ref: the_messages, onScroll: (event) => {
                    const messages = event.currentTarget;
                    if (shown.length < all.length && near_the_oldest(messages))
                        pages.value += 1;
                    const now_away = !at_the_newest(messages);
                    if (!now_away && away.peek() !== 'no')
                        away.value = 'no';
                    if (now_away && away.peek() === 'no')
                        away.value = 'yes';
                    marks_it_read();
                }, children: _jsx("div", { "data-part": "all", children: content }) }), away.value !== 'no' && (_jsxs("button", { type: "button", class: "tap", "data-part": "to-the-newest", "data-state": away.value, "aria-label": away.value === 'one_came'
                    ? words.the_conversation.to_the_newest_one_came
                    : words.the_conversation.to_the_newest, onClick: () => {
                    if (the_messages.current !== null)
                        the_messages.current.scrollTop = 0;
                    away.value = 'no';
                }, children: [_jsx(Glyph, { glyph: "arrow_down" }), away.value === 'one_came' && (_jsx("span", { class: "badge", "data-kind": "to_attend", "data-shape": "dot", "aria-hidden": "true" }))] })), _jsxs("form", { class: "composer", onSubmit: (event) => {
                    event.preventDefault();
                    writes(props.text.peek(), 'the_field');
                    // The focus stays on the field after «Invia».
                    the_field.current?.focus();
                }, children: [_jsx("p", { "data-part": "note", "data-kind": "fault", "data-state": written.value, role: "status", children: written.value === 'not_written' ? words.the_field.not_written : '' }), _jsxs("label", { "data-part": "field", children: [_jsx("span", { class: "for-a-screen-reader", children: words.the_field.label }), _jsx("textarea", { ref: the_field, name: "the_message", rows: 1, maxLength: 4_000, placeholder: words.the_field.placeholder, value: text, onInput: (event) => {
                                    props.text.value = event.currentTarget.value;
                                    if (written.peek() === 'not_written')
                                        written.value = 'nothing';
                                }, onKeyDown: (event) => {
                                    // Ctrl or ⌘ and Enter send, on a keyboard; Enter alone is a new line, as on a phone.
                                    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
                                        event.preventDefault();
                                        event.currentTarget.form?.requestSubmit();
                                    }
                                } })] }), _jsx("button", { type: "submit", "data-part": "send", "aria-label": words.the_field.send, disabled: blank || written.value === 'writing', 
                        // A tap on «Invia» leaves the focus on the field, the keyboard open.
                        onMouseDown: (event) => {
                            event.preventDefault();
                        }, children: _jsx(Glyph, { glyph: "send" }) })] }), the_opened !== undefined && (_jsx(TheDetails, { message: the_opened, offline: offline_now, phone: props.phone, closes: () => {
                    opened.value = undefined;
                }, copies: () => {
                    const copied = the_opened.text;
                    opened.value = undefined;
                    void props.phone.copies(copied).then((it_was) => {
                        passing.value = it_was ? words.the_details.copied : words.the_details.not_copied;
                    });
                }, sends_again: () => {
                    opened.value = undefined;
                    writes(the_opened.text, 'a_message_not_delivered');
                } }, the_opened.message_id)), the_passing_word !== undefined && (_jsx("p", { class: "passing-word", role: "status", children: _jsx("span", { children: the_passing_word }) })), _jsx("p", { class: "for-a-screen-reader", role: "status", "aria-atomic": "false", children: told.value.map((one) => (_jsx("span", { children: `${one.said} ` }, one.key))) })] }));
};
