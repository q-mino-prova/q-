import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
export const Choices = (props) => (_jsxs("fieldset", { class: "choices", children: [_jsx("legend", { children: props.question }), props.answers.map((one) => (_jsxs("label", { class: "choice", children: [_jsx("input", { type: "radio", name: props.name, value: one.answer, checked: props.chosen === one.answer, onChange: () => {
                        props.chooses(one.answer);
                    } }), _jsx("span", { "data-part": "name", children: one.name }), one.detail !== undefined && _jsx("small", { "data-part": "detail", children: one.detail })] }, one.answer)))] }));
