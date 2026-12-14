import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
import { useContext, useEffect, useRef } from 'preact/hooks';
import { QuestionsHoldThePage } from "./question.js";
export const Sheet = (props) => {
    const the_dialog = useRef(null);
    const closes = useRef(props.closes);
    closes.current = props.closes;
    const holds = useContext(QuestionsHoldThePage);
    useEffect(() => {
        const dialog = the_dialog.current;
        if (dialog === null)
            return;
        const cancelled = (event) => {
            event.preventDefault();
            closes.current();
        };
        // A tap on what is under the sheet reaches the dialog itself, not what it holds.
        const tapped = (event) => {
            if (event.target === dialog)
                closes.current();
        };
        dialog.addEventListener('cancel', cancelled);
        dialog.addEventListener('click', tapped);
        if (holds)
            dialog.showModal();
        else
            dialog.show();
        return () => {
            dialog.removeEventListener('cancel', cancelled);
            dialog.removeEventListener('click', tapped);
            if (dialog.open)
                dialog.close();
        };
    }, []);
    return (_jsxs("dialog", { class: "sheet", "aria-label": props.title, ref: the_dialog, children: [_jsx("h2", { tabIndex: -1, autofocus: true, children: props.title }), props.children, props.gestures !== undefined && _jsx("div", { "data-part": "gestures", children: props.gestures })] }));
};
