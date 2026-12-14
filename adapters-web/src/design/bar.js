import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
export const Bar = (props) => {
    const opens = props.opens;
    const lead = props.lead;
    const end = props.end;
    return (_jsxs("header", { class: "bar", children: [lead !== undefined && lead !== null && lead !== false && _jsx("div", { "data-part": "lead", children: lead }), _jsxs("div", { "data-part": "about", children: [props.face, _jsx("h1", { tabIndex: -1, children: opens === undefined ? (props.title) : (_jsx("button", { type: "button", "data-part": "opens", onClick: () => {
                                opens();
                            }, children: props.title })) }), props.detail !== undefined && _jsx("p", { "data-part": "detail", children: props.detail })] }), end !== undefined && end !== null && end !== false && _jsx("div", { "data-part": "end", children: end })] }));
};
