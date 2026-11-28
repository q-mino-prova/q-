import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The theme (USR-10, WEB-32; A, 28 Nov 2026: «manca l'opzione per scegliere
// il tema. Si può mettere nel menu»): the three themes, one under the other,
// as the choices of one question (native radios: a screen reader says which
// one is chosen and how many there are); the one she chose checked, the
// phone's when she chose none. A tap chooses it, asked of her node; the app
// wears it once her node has it (`TheScreens`, `the_theme_on_the_page`).
import * as the_theme from '@q-mino/domains/ui/the_theme/_dsl.ts';
import { Screen } from "../design/index.js";
import { a_screen, what_it_is_given } from "./a_screen.js";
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
    const state = screen.state.value;
    const read = given.value;
    const it = state === undefined || read === undefined
        ? undefined
        : the_theme.what_it_shows(state, read.given);
    return (_jsx(Screen, { title: props.texts.title, state: it?.themes.find((one) => one.chosen)?.theme, back: _jsx(Back, { onBack: () => {
                screen.happens({ happens: 'she_goes_back' });
            } }), children: it !== undefined && (_jsxs("fieldset", { "data-part": "themes", children: [_jsx("legend", { children: props.texts.which }), it.themes.map((one) => (_jsxs("label", { "data-part": "theme", children: [_jsx("input", { type: "radio", name: "theme", value: one.theme, checked: one.chosen, onChange: () => {
                                screen.happens({ happens: 'she_chooses', theme: one.theme });
                            } }), _jsx("span", { "data-part": "name", children: props.texts.the_themes[one.theme].name }), _jsx("small", { "data-part": "detail", children: props.texts.the_themes[one.theme].detail })] }, one.theme)))] })) }));
};
