import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// Her contacts, the home of the app (UI-5), since U4 a list of chats
// (UX-R1..R4, UX-R9, UX-R35): a bar of its own (the logo, «Cumino», the
// bell of what happened with its count, the menu); her bonds, a row each as
// a messenger draws it: her face, the name she gives it, and a line of the
// kernel's where there is something to tell (it has not added her yet; as
// it introduced itself); the marks of the extensions offered to it, each
// with its slots there (MSG-15, K-13), whose parts fill the row's areas
// (WEB-35: the hour, the last message, the badge). Her tap on a row opens
// its conversation where a slot is (the slot's gesture, to the whole
// screen), her card else; on her face, her card. The rows in the order of
// their last activity (`ui`), which the rendering feeds with the hours the
// rows show; the order holds while a conversation has the screen. The
// first gesture floats: a new contact, a sheet with the two handshakes.
// Nobody yet, an empty state. An extension that would draw on her rows and
// is off is proposed, one tap from its notice.
// [Q, C, high impact: A to discuss, 14 Dec 2026]
import { signal } from '@preact/signals';
import * as my_contacts from '@q-mino/domains/ui/my_contacts/_dsl.ts';
import * as my_contacts_value from '@q-mino/domains/ui/my_contacts/_value.ts';
import { useEffect, useRef } from 'preact/hooks';
import { Badge, Bar, Credit, EmptyState, Face, Gesture, List, Logo, Menu, Notice, PersonRow, Row, Screen, Sheet, } from "../design/index.js";
import { a_screen, kept, what_it_is_given } from "./a_screen.js";
import { TheMark, ThePoints } from "./parts.js";
import { the_app, the_word_or_its_fault } from "./the_app.js";
/** The glyph of each entry of the menu. */
const the_glyph_of = {
    the_extensions: 'puzzle',
    the_theme: 'settings',
    the_introduction: 'book_open',
    the_information: 'info',
};
/** The glyph of each way to a new contact. */
const the_glyph_of_a_way = {
    the_handshake_in_person: 'qr_code',
    the_handshake_at_a_distance: 'link',
};
const nothing_drawn = { hours: [], a_slot_has_the_screen: false };
/** An hour of a row, if what the row shows is an instant; none else (a part may write what it likes: the hour is read, never trusted). */
const the_hour_of = (bond, at) => {
    if (bond === undefined || at === null || at === undefined)
        return undefined;
    const instant = Date.parse(at);
    if (Number.isNaN(instant))
        return undefined;
    const hour = my_contacts_value.the_hour_of_a_row.safeParse({
        bond,
        at: new Date(instant).toISOString(),
    });
    return hour.success ? hour.data : undefined;
};
/**
 * The list as drawn, read from its rows (WEB-35): the instant of the `time`
 * a part wrote in each row's `meta` area, by the row's bond; and whether a
 * slot of a row is on the whole screen.
 */
const the_list_as_drawn = (list) => ({
    hours: [...list.querySelectorAll('.person-row[data-of]')].flatMap((row) => {
        const hour = the_hour_of(row.dataset['of'], row.querySelector('time[data-area="meta"][datetime]')?.getAttribute('datetime'));
        return hour === undefined ? [] : [hour];
    }),
    a_slot_has_the_screen: list.querySelector('.slot[data-state="on_the_whole_screen"]') !== null,
});
/** The contacts in the order they were drawn in, those not drawn then after them, in their own. */
const in_the_order_drawn = (list, drawn) => {
    const place = (contact) => {
        const at = drawn.indexOf(contact.bond);
        return at === -1 ? drawn.length : at;
    };
    return list.toSorted((one, other) => place(one) - place(other));
};
export const MyContacts = (props) => {
    const app = the_app();
    const screen = a_screen(app, {
        at_the_start: my_contacts.at_the_start,
        after: my_contacts.after,
    });
    const given = what_it_is_given(app, screen.state, async () => {
        const [contacts, held_letters, happened, extensions, offers] = await Promise.all([
            app.node.her_contacts(),
            app.node.the_held_letters(),
            app.node.what_happened(),
            app.node.the_extensions(),
            app.node.the_offers(),
        ]);
        return {
            contacts: [...contacts],
            held_letters: held_letters.length,
            happened: happened.length,
            extensions: [...extensions],
            offers,
        };
    });
    // The list as drawn, read again at each change of its rows (a part wrote its hour, a slot moved).
    const drawn = kept(() => signal(nothing_drawn));
    const the_home = useRef(null);
    useEffect(() => {
        const home = the_home.current;
        if (home === null)
            return;
        const reads = () => {
            const now = the_list_as_drawn(home);
            if (JSON.stringify(now) !== JSON.stringify(drawn.peek()))
                drawn.value = now;
        };
        const observer = new MutationObserver(reads);
        observer.observe(home, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['datetime', 'data-state', 'data-area'],
        });
        reads();
        return () => {
            observer.disconnect();
        };
    }, []);
    const state = screen.state.value;
    const read = given.value;
    const as_drawn = drawn.value;
    const it = state === undefined || read === undefined
        ? undefined
        : my_contacts.what_it_shows(state, {
            ...read.given,
            the_hours_of_the_rows: [...as_drawn.hours],
        });
    // The order holds while a conversation has the screen: a row moved then would be a slot moved in the
    // page, which gives the screen back; the list is not seen meanwhile.
    const the_order_drawn = useRef([]);
    const the_list = it?.contacts.are !== 'some'
        ? []
        : as_drawn.a_slot_has_the_screen
            ? in_the_order_drawn(it.contacts.list, the_order_drawn.current)
            : it.contacts.list;
    if (it !== undefined)
        the_order_drawn.current = the_list.map((contact) => contact.bond);
    const taps = (does) => ({ does: 'taps', taps: does });
    const happens = (what) => taps(() => {
        screen.happens(what);
    });
    const closes = () => {
        screen.happens({ happens: 'she_closes_what_is_over_it' });
    };
    // The extensions whose parts her rows hold, each once: the place's credit names them (WEB-30).
    const the_extensions_on_the_rows = [
        ...new Set(the_list.flatMap((contact) => contact.marks.map((mark) => mark.extension))),
    ];
    const the_name_of = (extension) => the_word_or_its_fault(app.common, app.words(extension)?.name, extension);
    const happened = it?.something_happened;
    const the_bell = happened === undefined
        ? props.texts.what_happened
        : props.texts.something_happened(happened.held_letters, happened.happened);
    return (_jsxs(Screen, { title: props.texts.title, state: it?.contacts.are, bar: _jsx(Bar, { title: props.texts.title, lead: _jsx(Logo, { size: "small" }), end: it !== undefined && (_jsxs(_Fragment, { children: [_jsx("span", { "data-part": "what-happened", "data-state": happened === undefined ? 'no' : 'yes', children: _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: the_bell, glyph: "bell", does: happens({ happens: 'she_opens_what_happened' }), ...(happened === undefined
                                ? {}
                                : {
                                    badge: (_jsx(Badge, { count: happened.held_letters + happened.happened, kind: happened.held_letters > 0 ? 'fault' : 'to_attend', named: the_bell })),
                                }) }) }), _jsx("span", { "data-part": "the-menu", children: _jsx(Gesture, { kind: "quiet", shape: "its_glyph_alone", label: props.texts.the_menu, glyph: "ellipsis_vertical", does: happens({ happens: 'she_opens_the_menu' }) }) })] })) }), floating: it?.contacts.are === 'some' ? (_jsx(Gesture, { kind: "floating", label: props.texts.a_new_contact, glyph: "user_plus", does: happens({ happens: 'she_asks_for_a_new_contact' }) })) : undefined, children: [it?.over_it.is === 'the_menu' && (_jsx(Menu, { label: props.texts.the_menu, closes: closes, children: it.over_it.entries.map((entry) => (_jsx(Gesture, { kind: "quiet", label: props.texts.the_entries[entry], glyph: the_glyph_of[entry], does: happens({ happens: 'she_chooses', entry }) }, entry))) })), it?.over_it.is === 'the_ways_to_a_new_contact' && (_jsx(Sheet, { title: props.texts.a_new_contact, closes: closes, children: _jsx(List, { children: it.over_it.ways.map((way) => (_jsx(Row, { glyph: the_glyph_of_a_way[way], title: props.texts.the_ways[way].name, detail: props.texts.the_ways[way].detail, opens: () => {
                            screen.happens({ happens: 'she_chooses_a_way', way });
                        } }, way))) }) })), _jsxs("div", { "data-part": "the-home", ref: the_home, children: [it?.proposals.map((extension) => (_jsx("div", { "data-part": "a-proposal", children: _jsx(Notice, { kind: "information", title: the_name_of(extension), closes: {
                                label: props.texts.turn_on(the_name_of(extension)),
                                taps: () => {
                                    screen.happens({ happens: 'she_takes_a_proposal', extension });
                                },
                            }, children: app.words(extension)?.what_it_is_for }) }, extension))), it?.contacts.are === 'none_yet' && (_jsx(EmptyState, { title: props.texts.none_yet.title, gestures: _jsx(Gesture, { kind: "primary", label: props.texts.a_new_contact, glyph: "user_plus", does: happens({ happens: 'she_asks_for_a_new_contact' }) }), children: props.texts.none_yet.says })), it?.contacts.are === 'some' && (_jsx(List, { label: props.texts.the_list, kind: "to_the_edges", children: the_list.map((contact) => {
                            const opens_the_card = () => {
                                screen.happens({ happens: 'she_opens_a_contact', bond: contact.bond });
                            };
                            // A row with a slot is its conversation's: the slot's gesture takes her tap, the part its line.
                            const it_has_a_slot = contact.marks.some((mark) => mark.slots.length > 0);
                            const the_line = !contact.they_have_me
                                ? props.texts.not_yet
                                : contact.introduced_as !== undefined
                                    ? props.texts.introduced_as(contact.introduced_as)
                                    : undefined;
                            return (_jsx(PersonRow, { of: contact.bond, name: contact.name, face: _jsx(Face, { name: contact.name, of: contact.bond, opens: {
                                        label: props.texts.open_the_card_of(contact.name),
                                        taps: opens_the_card,
                                    } }), ...(it_has_a_slot ? {} : { opens: opens_the_card, line: the_line }), children: contact.marks.map((mark) => (_jsx(TheMark, { extension: mark.extension, children: _jsx(ThePoints, { mark: mark, about: contact.name, opens_the_subject: opens_the_card, course_of: () => ({ course: 'nothing_asked' }), taps: () => undefined, opens: () => undefined }) }, mark.extension))) }, contact.bond));
                        }) })), the_extensions_on_the_rows.length > 0 && (_jsx(Credit, { children: props.texts.the_lines_are_of(the_extensions_on_the_rows.map(the_name_of)) }))] })] }));
};
