import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "preact/jsx-runtime";
import * as an_extension from '@q-mino/domains/ui/an_extension/_dsl.ts';
import { Details, Flaw, Gesture, Notice, Screen, Sheet, Switch } from "../design/index.js";
import { a_screen, kept, what_it_is_given } from "./a_screen.js";
import { Back, TheEndToTell, TheMark, ThePoints } from "./parts.js";
import { in_its_words, the_app, the_word_or_its_fault, what_it_asked_now, } from "./the_app.js";
import { TheNews } from "./what_happened.js";
/** The plural of a point, as an extension's words name its labels (EXT-16). */
const the_labels_of = {
    action: 'actions',
    slot: 'slots',
    page: 'pages',
};
/** What an extension asks, in her words: a place by its label in the extension's words, or the fault of its missing (WEB-22). */
const the_words_of_what_it_asks = (texts, common, words, asks) => {
    switch (asks.asks) {
        case 'to_answer_your_bonds':
            return texts.to_answer_your_bonds(asks.leaves);
        case 'a_place_on_your_screens':
            return in_its_words(common, words?.[the_labels_of[asks.point]][asks.name], asks.name, (label) => texts.a_place_on_your_screens[asks.point](label, asks.place));
        case 'to_see_the_peers_key':
        case 'to_see_the_name_of_the_bond':
        case 'to_see_the_time_they_declare':
        case 'to_send_requests_on_your_bonds':
        case 'a_storage_of_its_own':
        case 'all_that_cumino_reaches':
        case 'its_parts_act_with_no_tap':
            return texts.what_it_asks[asks.asks];
    }
};
/** What the kernel cannot fence (USR-7): told apart from what the extension asks, in the sign of a flaw (UX-R18). */
const it_is_a_flaw = (asks) => asks.asks === 'all_that_cumino_reaches' || asks.asks === 'its_parts_act_with_no_tap';
const nothing_asked = { course: 'nothing_asked' };
/** The course of its activation or deactivation, the last she asked. */
/** The course of the last activity of an action of its mark (UI-3). */
const the_course_of_an_action = (shown, action) => shown.courses.filter((one) => one.for.for === 'an_action' && one.for.action === action).at(-1)
    ?.course ?? nothing_asked;
const the_course_of_its_state = (shown) => shown.courses
    .filter((one) => one.for.for === 'activating' || one.for.for === 'deactivating')
    .at(-1)?.course ?? nothing_asked;
export const AnExtension = (props) => {
    const app = the_app();
    const extension = kept(() => props.screen.extension);
    // Opened from the home's proposal (UX-R9), its notice is open already.
    const the_notice_at_first = kept(() => props.screen.the_notice === 'open' ? 'open' : 'closed');
    const screen = a_screen(app, {
        at_the_start: () => an_extension.at_the_start(extension, the_notice_at_first),
        after: an_extension.after,
        told_the_end: (ended) => ended,
    });
    const given = what_it_is_given(app, screen.state, async (state) => {
        const [extensions, held_letters, happened, activities] = await Promise.all([
            app.node.the_extensions(),
            app.node.the_held_letters(),
            app.node.what_happened(),
            Promise.all(state.asked.map((one) => app.node.an_activity(one.asked.activity_id))),
        ]);
        return {
            extension: extensions.find((one) => one.extension === state.extension),
            held_letters: [...held_letters],
            happened: [...happened],
            activities: activities.filter((card) => card !== undefined),
        };
    });
    const the_manifest = () => given.value?.given.extension?.manifest;
    const may = (it) => {
        switch (it.may) {
            case 'activate':
            case 'accept_the_new_manifest':
                screen.happens({ happens: 'she_asks_to_activate_it' });
                return;
            case 'deactivate':
                screen.happens({ happens: 'she_deactivates_it', asked: what_it_asked_now(app.device) });
                return;
            case 'wait':
                return;
        }
    };
    const accepts = () => {
        const manifest = the_manifest();
        if (manifest === undefined)
            return;
        screen.happens({ happens: 'she_accepts', manifest, asked: what_it_asked_now(app.device) });
    };
    const state = screen.state.value;
    const read = given.value;
    const shown = state === undefined || read === undefined
        ? undefined
        : an_extension.what_it_shows(state, read.given);
    const manifest = the_manifest();
    const taps = (does) => ({ does: 'taps', taps: does });
    const the_notice_title = manifest === undefined
        ? undefined
        : in_its_words(app.common, app.words(manifest.name)?.name, manifest.name, props.texts.the_notice);
    return (_jsxs(Screen, { title: shown?.shows === 'the_extension'
            ? the_word_or_its_fault(app.common, app.words(shown.extension)?.name, shown.extension)
            : props.texts.title, state: shown?.shows, back: _jsx(Back, { onBack: () => {
                screen.happens({ happens: 'she_goes_back' });
            } }), children: [shown?.shows === 'no_such_extension' && (_jsx(Notice, { kind: "information", children: props.texts.no_such_extension })), shown?.shows === 'the_extension' && (_jsxs(_Fragment, { children: [_jsxs("div", { "data-part": "the-extension", children: [app.words(shown.extension)?.what_it_is_for !== undefined && (_jsx("p", { "data-part": "what-it-is-for", children: app.words(shown.extension)?.what_it_is_for })), _jsx("div", { "data-part": "may", "data-state": shown.may, children: shown.may === 'accept_the_new_manifest' ? (_jsxs(_Fragment, { children: [_jsx("p", { "data-part": "the-state", "data-state": shown.is, children: props.texts.is[shown.is] }), _jsx(Gesture, { kind: "primary", label: props.texts.may[shown.may], does: taps(() => {
                                                may(shown);
                                            }) })] })) : (_jsx(Switch, { label: props.texts.is[shown.is], detail: shown.may === 'wait'
                                        ? props.texts.may.wait
                                        : props.texts.turned[shown.is === 'active' ? 'off' : 'on'], on: shown.is === 'active', turns: () => {
                                        may(shown);
                                    } })) }), _jsx(TheEndToTell, { course: the_course_of_its_state(shown) }), _jsx(Details, { title: props.texts.the_details, children: _jsx("p", { "data-part": "the-version", children: props.texts.the_version(shown.version) }) })] }), shown.the_notice !== undefined && (_jsxs(Sheet, { title: the_notice_title ?? props.texts.title, closes: () => {
                            screen.happens({ happens: 'she_does_not_accept' });
                        }, gestures: _jsxs(_Fragment, { children: [_jsx(Gesture, { kind: "primary", label: props.texts.accept, does: taps(accepts) }), _jsx(Gesture, { kind: "quiet", label: props.texts.do_not_accept, does: taps(() => {
                                        screen.happens({ happens: 'she_does_not_accept' });
                                    }) })] }), children: [_jsx("ul", { "data-part": "what-it-asks", children: shown.the_notice
                                    .filter((asks) => !it_is_a_flaw(asks))
                                    .map((asks, index) => (_jsx("li", { children: the_words_of_what_it_asks(props.texts, app.common, app.words(shown.extension), asks) }, index))) }), shown.the_notice.some(it_is_a_flaw) && (_jsx(Flaw, { title: props.texts.what_cumino_cannot_guarantee, children: _jsx("ul", { "data-part": "the-flaws", children: shown.the_notice.filter(it_is_a_flaw).map((asks, index) => (_jsx("li", { children: the_words_of_what_it_asks(props.texts, app.common, app.words(shown.extension), asks) }, index))) }) }))] })), _jsxs(TheMark, { extension: shown.extension, children: [shown.mark.points !== undefined && (_jsx(ThePointsOfItsMark, { shown: shown, points: shown.mark.points, happens: screen.happens })), shown.mark.held_letters.length + shown.mark.happened.length > 0 ? (_jsx(TheNews, { texts: props.texts.the_news, held_letters: shown.mark.held_letters, happened: shown.mark.happened, sends_again: (held) => {
                                    screen.happens({
                                        happens: 'she_sends_a_letter_again',
                                        held,
                                        asked: what_it_asked_now(app.device),
                                    });
                                }, puts_aside: (held, because) => {
                                    screen.happens({
                                        happens: 'she_puts_a_letter_aside',
                                        held,
                                        because,
                                        asked: what_it_asked_now(app.device),
                                    });
                                } })) : (shown.mark.points === undefined && _jsx("p", { children: props.texts.no_news }))] })] }))] }));
};
/** The points of its mark on its own screen, and her gestures on them. */
const ThePointsOfItsMark = (props) => {
    const app = the_app();
    return (_jsx(ThePoints, { mark: props.points, course_of: (action) => the_course_of_an_action(props.shown, action), taps: (action) => {
            props.happens({
                happens: 'she_taps_an_action',
                mark: props.points,
                action,
                asked: what_it_asked_now(app.device),
            });
        }, opens: (page) => {
            props.happens({ happens: 'she_opens_a_page', mark: props.points, page });
        } }));
};
