import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// The gallery (WEB-28): every component, and every screen, in every case,
// each story drawn twice side by side, in Roano and in Lavagna (each frame
// its own `color-scheme`, which `light-dark()` follows). Asked for one
// story and one theme (`?story=<id>&theme=light`), it shows that one alone,
// as the screenshots' script asks (`scripts/screens.mjs`). [Q, C, 24 Nov 2026]
import { QuestionsHoldThePage, SlotsTakeTheScreen } from '@q-mino/adapters-web/design';
const both = ['light', 'dark'];
/**
 * The files by their group, the first part of their title (`Foundations/Colour`:
 * the group `Foundations`, the name `Colour`), in the order they come: the
 * design system's foundations, its components (`Design`), the screens.
 */
const the_groups_of = (files) => {
    const groups = new Map();
    for (const file of files) {
        const [group = '', ...rest] = file.title.split('/');
        groups.set(group, [...(groups.get(group) ?? []), { id: file.id, name: rest.join('/') }]);
    }
    return [...groups].map(([name, of]) => ({ name, files: of }));
};
const AStory = (props) => (_jsxs("article", { class: "gallery-story", "data-story": props.story.id, children: [_jsx("h3", { children: _jsx("a", { href: `?story=${props.story.id}`, children: props.story.name }) }), _jsx("div", { "data-part": "frames", children: props.themes.map((theme) => (_jsxs("div", { "data-part": "frame", "data-theme": theme, children: [_jsx("small", { "data-part": "theme-name", children: props.texts.themes[theme] }), _jsx(QuestionsHoldThePage.Provider, { value: props.themes.length === 1, children: _jsx(SlotsTakeTheScreen.Provider, { value: props.themes.length === 1, children: props.story.render() }) })] }, theme))) })] }));
export const TheGallery = (props) => {
    const shows = props.shows;
    if (shows.shows === 'a_story') {
        const story = props.files
            .flatMap((file) => file.stories)
            .find((each) => each.id === shows.story);
        return (_jsxs("main", { class: "gallery", "data-state": "a_story", children: [story === undefined ? (_jsx("p", { role: "alert", children: props.texts.no_such_story(shows.story) })) : (_jsx(AStory, { story: story, themes: shows.themes, texts: props.texts })), _jsx("p", { "data-part": "all", children: _jsx("a", { href: "?", children: props.texts.all_the_stories }) })] }));
    }
    return (_jsxs("main", { class: "gallery", "data-state": "everything", children: [_jsxs("header", { children: [_jsx("h1", { children: props.texts.title }), _jsx("p", { children: props.texts.intro }), _jsx("nav", { children: the_groups_of(props.files).map((group) => (_jsxs("section", { "aria-label": group.name, children: [_jsx("h2", { children: group.name }), _jsx("ul", { children: group.files.map((file) => (_jsx("li", { children: _jsx("a", { href: `#${file.id}`, children: file.name }) }, file.id))) })] }, group.name))) })] }), props.files.map((file) => (_jsxs("section", { id: file.id, "aria-label": file.title, children: [_jsx("h2", { children: file.title }), file.stories.map((story) => (_jsx(AStory, { story: story, themes: both, texts: props.texts }, story.id)))] }, file.id)))] }));
};
