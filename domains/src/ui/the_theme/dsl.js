// The theme, as sentences (USR-10, WEB-32): she chooses a theme and stays,
// asking her node to keep it; the one she chose is marked, the phone's when
// she chose none.
import { _ui } from "./_scope_dsl.js";
/** The themes, in their order: as the phone's first, the default; then Roano, the light one, and Lavagna, the dark one. */
const the_themes = ['like_the_phone', 'roano', 'lavagna'];
/** The screen at its start. */
export const at_the_start = () => ({});
/** After what happens on the screen: a theme chosen is asked of her node, she stays; back, back. */
export const after = (state, happens) => {
    switch (happens.happens) {
        case 'she_chooses':
            return _ui.dsl.it_stays(state, [{ asks: 'to_choose_a_theme', theme: happens.theme }]);
        case 'she_goes_back':
            return _ui.dsl.it_goes(state, { goes: 'back' });
    }
};
/** What the screen shows, given the theme she chose: none chosen, as the phone's. */
export const what_it_shows = (_state, given) => {
    const chosen = given.chosen ?? 'like_the_phone';
    return { themes: the_themes.map((theme) => ({ theme, chosen: theme === chosen })) };
};
