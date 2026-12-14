import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
// The information (UX-R11, UI-5): what the app's frame told over and under
// every screen, in a place of its own, read from the home's menu: the
// release she runs (its name, its code, the mark of a test release); what
// the browser does with the data on the phone (WEB-11), with what she can
// do about it; the server her letters go through, as its own screen tells
// it. Informative, no choice. [Q, C, 14 Dec 2026]
import * as the_information from '@q-mino/domains/ui/the_information/_dsl.ts';
import * as the_server from '@q-mino/domains/ui/the_server/_dsl.ts';
import { Flaw, Screen, Section, Signature } from "../design/index.js";
import { a_screen, what_it_is_given } from "./a_screen.js";
import { Back } from "./parts.js";
import { the_app } from "./the_app.js";
import { TheServerTold } from "./the_server.js";
export const TheInformation = (props) => {
    const app = the_app();
    const screen = a_screen(app, { at_the_start: the_information.at_the_start, after: the_information.after });
    const given = what_it_is_given(app, screen.state, async () => {
        const relays = await app.node.the_relay();
        return {
            relay: relays.address,
            nostr_relays: relays.nostr_relays.map((each) => each.address),
        };
    });
    const read = given.value;
    const told = app.the_information;
    return (_jsxs(Screen, { title: props.texts.title, back: _jsx(Back, { onBack: () => {
                screen.happens({ happens: 'she_goes_back' });
            } }), children: [_jsxs("div", { "data-part": "the-signature", children: [_jsx(Signature, { size: "medium", named: props.texts.cumino }), told?.release.on_the_test_channel === true && (_jsx("p", { "data-part": "channel", children: props.texts.a_test_release }))] }), told !== undefined && (_jsxs(Section, { title: props.texts.the_release, children: [_jsx("p", { "data-part": "the-version", children: props.texts.the_version(told.release.version) }), _jsxs("p", { "data-part": "the-code", children: [props.texts.the_code, ' ', _jsx("a", { href: told.release.the_code, children: told.release.commit.slice(0, 7) }), told.release.committed_at !== undefined && (_jsxs(_Fragment, { children: [' ', props.texts.committed_on(told.release.committed_at, app.device.clock.time_zone)] }))] })] })), told !== undefined && (_jsx(Section, { title: props.texts.the_data, children: _jsx("div", { "data-part": "the-storage", "data-state": told.storage, children: told.storage === 'persistent' ? (_jsx("p", { children: props.texts.the_storage.persistent })) : (_jsxs(Flaw, { title: app.common.what_it_does_not_guarantee, children: [props.texts.the_storage[told.storage], " ", props.texts.what_she_can_do] })) }) })), read !== undefined && (_jsx(Section, { title: props.texts.the_server, children: _jsx(TheServerTold, { texts: props.the_servers, it: the_server.what_it_shows({}, read.given), its_public_configuration: props.its_public_configuration }) }))] }));
};
