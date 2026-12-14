import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The theme (USR-10, WEB-32; A, 28 Nov 2026: «manca l'opzione per scegliere
// il tema. Si può mettere nel menu»): the three themes, one under the other,
// as the choices of one question (native radios: a screen reader says which
// one is chosen and how many there are); the one she chose checked, the
// phone's when she chose none. A tap chooses it, asked of her node; the app
// wears it once her node has it (`TheScreens`, `the_theme_on_the_page`).
import * as the_theme from '@q-mino/domains/ui/the_theme/_dsl.ts';
import { signal } from '@preact/signals';
import { Choices, Screen } from "../design/index.js";
import { the_sizes_of_the_text } from "../theme/index.js";
import { a_screen, kept, what_it_is_given } from "./a_screen.js";
import { Back } from "./parts.js";
import { the_app } from "./the_app.js";
export const TheTheme = (props) => {
    const app = the_app();
    const screen = a_screen(app, {
        at_the_start: the_theme.at_the_start,
        after: the_theme.after,
    });
    const given = what_it_is_given(app, screen.state, async () => {
        const chosen = await app.node.the_theme();
        return chosen === undefined ? {} : { chosen };
    });
    // The size of the text is the page's (WEB-34): read from it once, chosen on it, drawn from what was chosen.
    const the_size = kept(() => signal(app.device.the_size_of_the_text?.reads() ?? 'as_it_is'));
    const state = screen.state.value;
    const read = given.value;
    const it = state === undefined || read === undefined
        ? undefined
        : the_theme.what_it_shows(state, read.given);
    return (_jsxs(Screen, { title: props.texts.title, state: it?.themes.find((one) => one.chosen)?.theme, back: _jsx(Back, { onBack: () => {
                screen.happens({ happens: 'she_goes_back' });
            } }), children: [it !== undefined && (_jsx(Choices, { question: props.texts.which, name: "theme", answers: it.themes.map((one) => ({
                    answer: one.theme,
                    name: props.texts.the_themes[one.theme].name,
                    detail: props.texts.the_themes[one.theme].detail,
                })), chosen: it.themes.find((one) => one.chosen)?.theme, chooses: (theme) => {
                    screen.happens({ happens: 'she_chooses', theme });
                } })), it !== undefined && app.device.the_size_of_the_text !== undefined && (_jsxs("div", { "data-part": "the-size-of-the-text", "data-state": the_size.value, children: [_jsx(Choices, { question: props.texts.which_size, name: "text-size", answers: the_sizes_of_the_text.map((size) => ({
                            answer: size,
                            name: props.texts.the_sizes[size],
                        })), chosen: the_size.value, chooses: (size) => {
                            app.device.the_size_of_the_text?.chooses(size);
                            the_size.value = size;
                        } }), _jsx("p", { "data-part": "a-sample", children: props.texts.a_sample })] }))] }));
};
