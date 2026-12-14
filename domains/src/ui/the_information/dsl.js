// The information, as sentences (UX-R11): she reads it and goes back.
import { _ui } from "./_scope_dsl.js";
/** The screen at its start. */
export const at_the_start = () => ({});
/** After what happens on the screen, which is one thing, she goes back: back where she was. */
export const after = (state) => _ui.dsl.it_goes(state, { goes: 'back' });
