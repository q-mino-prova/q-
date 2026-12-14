import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// PassingWord (WEB-27, UX-R23): a word that passes: how a gesture ended, when
// the screen already shows it («Nome cambiato», «Link copiato»), at the
// bottom, over the screen, gone by itself after a few seconds. A status,
// said politely by a screen reader; never a fault (a fault stays, a
// `Notice`), never the only place something is told. Its end is told to
// the screen, whose state it is (UI-1); the timer does not outlive it.
// [Q, C, 13 Dec 2026]
import { useEffect, useRef } from 'preact/hooks';
import { Icon } from "./icon.js";
/** How long a passing word stays, in milliseconds, when nothing else is said. */
export const how_long_a_passing_word_lasts = 4_000;
export const PassingWord = (props) => {
    const ends = useRef(props.ends);
    ends.current = props.ends;
    const lasts = props.lasts ?? how_long_a_passing_word_lasts;
    useEffect(() => {
        if (lasts === 'until_it_is_told')
            return;
        const timer = setTimeout(() => {
            ends.current();
        }, lasts);
        return () => {
            clearTimeout(timer);
        };
    }, [lasts]);
    return (_jsxs("p", { class: "passing-word", role: "status", children: [props.glyph !== undefined && _jsx(Icon, { glyph: props.glyph }), _jsx("span", { children: props.children })] }));
};
