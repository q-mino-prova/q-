import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "preact/jsx-runtime";
// The server (UI-5; 1c of the notes on screens): informative, no choice. The
// relay of the configuration her letters go through, what it declares, what
// it sees and what it does not; shown once after her first face, read again
// from the menu; she goes on, to the start. Since the MVP's part 2 drawn with the
// design's components (WEB-29). Since step 24's part 3, a link to the relay's
// public configuration, when the composition root gives it (REL-8). Since
// Nostr's stage 1, the Nostr relays of the configuration and their flaws.
import * as the_server from '@q-mino/domains/ui/the_server/_dsl.ts';
import { Details, Flaw, Gesture, Screen } from "../design/index.js";
import { a_screen, what_it_is_given } from "./a_screen.js";
import { the_app } from "./the_app.js";
import { TheFlawsOfTheNostrRelays } from "./parts.js";
export const TheServer = (props) => {
    const app = the_app();
    const screen = a_screen(app, {
        at_the_start: the_server.at_the_start,
        after: the_server.after,
    });
    const given = what_it_is_given(app, screen.state, async () => {
        const relays = await app.node.the_relay();
        return {
            relay: relays.address,
            nostr_relays: relays.nostr_relays.map((each) => each.address),
        };
    });
    const state = screen.state.value;
    const read = given.value;
    const it = state === undefined || read === undefined
        ? undefined
        : the_server.what_it_shows(state, read.given);
    const taps = (does) => ({ does: 'taps', taps: does });
    return (_jsx(Screen, { title: props.texts.title, gestures: it !== undefined && (_jsx(Gesture, { kind: "primary", label: props.texts.go_on, does: taps(() => {
                screen.happens({ happens: 'she_goes_on' });
            }) })), children: it !== undefined && (_jsx(TheServerTold, { texts: props.texts, it: it, its_public_configuration: props.its_public_configuration })) }));
};
/**
 * The server, told (UI-5, UX-R10): what it does and what it sees, in three
 * sentences; that Cumino tells it and cannot verify it, the flaw; and, one
 * level down, the machine's words: its address, its public configuration,
 * the Nostr relays and their flaws. Drawn on the server's screen, once
 * after the introduction, and on the information's, where it stays.
 */
export const TheServerTold = (props) => {
    const app = the_app();
    const it = props.it;
    return (_jsxs("div", { "data-part": "the-server", children: [_jsx("p", { children: props.texts.it_carries_your_letters }), _jsx("p", { children: props.texts.it_sees }), _jsx("p", { children: props.texts.it_does_not_see }), _jsx(Flaw, { title: app.common.what_it_does_not_guarantee, children: props.texts.it_is_told_not_guaranteed }), _jsxs(Details, { title: props.texts.the_details, children: [_jsx("p", { "data-part": "the-relay", children: props.texts.its_address(it.relay) }), props.its_public_configuration !== undefined && (_jsx("p", { children: _jsx("a", { href: props.its_public_configuration, children: props.texts.its_public_configuration }) })), it.nostr_relays.are === 'these' && (_jsxs(_Fragment, { children: [_jsx("p", { "data-part": "the_nostr_relays", children: props.texts.the_nostr_relays(it.nostr_relays.addresses) }), props.its_public_configuration !== undefined && (_jsx("p", { children: _jsx("a", { href: `${props.its_public_configuration}#the-nostr-relays`, children: props.texts.what_the_nostr_relays_are }) })), _jsx(TheFlawsOfTheNostrRelays, {})] }))] })] }));
};
