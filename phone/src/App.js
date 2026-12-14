import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "preact/jsx-runtime";
import { signal } from '@preact/signals';
import { useEffect, useRef } from 'preact/hooks';
import { why_it_does_not_start, } from "./node/index.js";
import { Gesture, Notice, Signature, Why } from '@q-mino/adapters-web/design';
import { the_build } from "./build_info.js";
import { the_repository } from "./the_project.js";
import { texts } from "./texts/index.js";
import { UpdatePrompt } from "./UpdatePrompt.js";
// The app's frame (PWA-2, PWA-5): the node's start in this tab and what it
// came to, each a screen of its own, the kernel's screens once it runs
// (WEB-18); the storage the browser keeps or may clear, told (WEB-11, F6);
// the update with notice. Since U4 (UX-R11) the storage is told once, in a
// notice she closes, and stays in «Informazioni» with the release, which
// the screens tell there: nothing is pinned over or under every screen.
// While it opens, the logo and the name on the theme's paper (UX-R34). A node that stops by
// itself (another tab took it, a new release closed it) says so and offers
// to open it here again (WEB-10). The data of an older test release (WEB-8),
// met at the start or by the screens' first reads, can be cleared on the
// test channel only: the node stopped, its database deleted, the app opened
// again.
/** The key under which the page keeps that she closed the notice of the storage, by what it told (told again if the browser's answer changes). */
const the_key_of_the_storage_told = 'cumino.told.the_storage';
export const App = (props) => {
    // The app's state, made at its first render, the same at every render after.
    const made = useRef(undefined);
    made.current ??= the_app_s_state(props);
    const { now, opens, clears_the_data_and_starts_again, on_the_test_channel } = made.current;
    useEffect(() => {
        opens('if_no_tab_is');
    }, []);
    const it = now.value;
    const before_the_update = async () => {
        const at_the_update = now.peek();
        if (at_the_update.now === 'running')
            await at_the_update.node.stops();
    };
    const taps = (does) => ({ does: 'taps', taps: does });
    return (_jsxs("div", { class: "app", "data-state": it.now, children: [(it.now === 'opening' || it.now === 'clearing_the_data') && (_jsxs("div", { "data-part": "opening", role: "status", children: [_jsx(Signature, { size: "large", named: texts.app.reading }), _jsx("p", { children: texts.start.opening })] })), it.now === 'another_tab' && (_jsxs("div", { "data-part": "told", children: [_jsx(Notice, { kind: "information", children: texts.start.another_tab }), _jsx(Gesture, { kind: "primary", label: texts.start.use_here, does: taps(() => {
                            opens('use_here');
                        }) })] })), it.now === 'it_does_not_start' && (_jsxs("section", { role: "alert", class: "it-does-not-start", "data-state": it.why.why, children: [it.why.why === 'an_extension_does_not_compose' && (_jsxs(_Fragment, { children: [_jsx("h1", { children: texts.start.an_extension_does_not_compose }), _jsx("ul", { children: it.why.faults.map((one, index) => (_jsx("li", { children: texts.start.the_composition_faults[one.fault](one.extension) }, index))) })] })), it.why.why === 'the_data_of_an_older_test_release' && (_jsxs(_Fragment, { children: [_jsx("h1", { children: texts.start.it_does_not_start }), _jsx("p", { children: texts.start.the_data_of_an_older_test_release }), on_the_test_channel && (_jsx(Gesture, { kind: "dangerous", label: texts.start.clear_the_data_and_start_again, does: taps(() => {
                                    clears_the_data_and_starts_again(undefined);
                                }) }))] })), it.why.why === 'a_fault' && _jsx("h1", { children: texts.start.it_does_not_start }), _jsx(Why, { title: texts.start.why, message: it.why.message })] })), it.now === 'stopped' && it.why === 'used_elsewhere' && (_jsxs("div", { "data-part": "told", children: [_jsx(Notice, { kind: "information", children: texts.start.used_elsewhere }), _jsx(Gesture, { kind: "primary", label: texts.start.use_here, does: taps(() => {
                            opens('use_here');
                        }) })] })), it.now === 'stopped' && it.why === 'closed_for_a_new_release' && (_jsxs("div", { "data-part": "told", children: [_jsx(Notice, { kind: "information", children: texts.start.closed_for_a_new_release }), _jsx(Gesture, { kind: "primary", label: texts.start.reload, glyph: "refresh_cw", does: taps(() => {
                            props.reopens();
                        }) })] })), it.now === 'running' && (_jsx(TheNodeRunning, { node: it.node, screens: props.screens, clears_the_data_and_starts_again: on_the_test_channel ? clears_the_data_and_starts_again : undefined, keeps: props.keeps })), _jsx(UpdatePrompt, { before_the_update: before_the_update })] }));
};
/** The app's state and its gestures: the node's start, what it came to, the data cleared. */
const the_app_s_state = (props) => {
    const now = signal({ now: 'opening' });
    /** The gesture, on the test channel only (WEB-8): on the release the sentence alone. */
    const on_the_test_channel = the_build.channel !== 'release';
    const opens = (how) => {
        now.value = { now: 'opening' };
        props.starts(how).then((start) => {
            switch (start.start) {
                case 'another_tab':
                    now.value = { now: 'another_tab' };
                    return;
                case 'it_does_not_start':
                    now.value = { now: 'it_does_not_start', why: start.why };
                    return;
                case 'running':
                    now.value = { now: 'running', node: start.node };
                    void start.node.stopped.then((why) => {
                        // Stopped to clear the data, the node is not told as stopped by itself.
                        if (now.peek().now !== 'clearing_the_data')
                            now.value = { now: 'stopped', why };
                    });
                    return;
            }
        }, (fault) => {
            now.value = { now: 'it_does_not_start', why: why_it_does_not_start(fault) };
        });
    };
    /** Her gesture on the data of an older test release (WEB-8): the node stopped, if it runs, its database deleted, the app opened again. */
    const clears_the_data_and_starts_again = (node) => {
        now.value = { now: 'clearing_the_data' };
        void (async () => {
            await node?.stops();
            await props.clears_the_data();
            props.reopens();
        })().catch((fault) => {
            now.value = { now: 'it_does_not_start', why: why_it_does_not_start(fault) };
        });
    };
    return { now, opens, clears_the_data_and_starts_again, on_the_test_channel };
};
/** The gesture on the data for this node, when the channel gives it. */
const the_gesture_on = (node, clears) => clears === undefined
    ? undefined
    : () => {
        clears(node);
    };
/** What she was told of the storage and closed, as the page kept it; none kept, or a storage refused: nothing. */
const what_was_told = (keeps) => {
    try {
        return keeps().getItem(the_key_of_the_storage_told);
    }
    catch {
        return null;
    }
};
/** A node running: the storage told once, until she closes it (WEB-11, UX-R11), and its screens, made once for it. */
const TheNodeRunning = (props) => {
    const screens = useRef(undefined);
    if (screens.current?.node !== props.node)
        screens.current = {
            node: props.node,
            drawn: props.screens(props.node, the_gesture_on(props.node, props.clears_the_data_and_starts_again), {
                release: {
                    version: the_build.version,
                    commit: the_build.commit,
                    committed_at: the_build.committed_at === 'unknown' ? undefined : the_build.committed_at,
                    the_code: `${the_repository}/commit/${the_build.commit}`,
                    on_the_test_channel: the_build.channel !== 'release',
                },
                storage: props.node.the_storage,
            }),
        };
    // What she was told of the storage and closed, as the page kept it: told again only if the browser's answer changed.
    const made = useRef(undefined);
    made.current ??= signal(what_was_told(props.keeps));
    const the_storage_told = made.current;
    const told = the_storage_told.value;
    return (_jsxs(_Fragment, { children: [props.node.the_storage !== 'persistent' && told !== props.node.the_storage && (_jsx("div", { "data-part": "the-storage", "data-state": props.node.the_storage, children: _jsx(Notice, { kind: "information", title: texts.the_storage.title, closes: {
                        label: texts.the_storage.understood,
                        taps: () => {
                            the_storage_told.value = props.node.the_storage;
                            try {
                                props.keeps().setItem(the_key_of_the_storage_told, props.node.the_storage);
                            }
                            catch {
                                // A storage refused: told again at the next start.
                            }
                        },
                    }, children: props.node.the_storage === 'best_effort'
                        ? texts.the_storage.best_effort
                        : texts.the_storage.not_told }) })), screens.current.drawn] }));
};
