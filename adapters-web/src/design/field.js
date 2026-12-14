import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
export const Field = (props) => {
    const tells = props.tells ?? { tells: 'nothing' };
    const holds = props.holds;
    const what_it_holds = holds.holds === 'the_screens'
        ? {
            value: holds.value,
            onInput: (event) => {
                holds.types(event.currentTarget.value);
            },
        }
        : holds.holds === 'a_text_to_copy'
            ? {
                value: holds.value,
                readOnly: true,
                onFocus: (event) => {
                    event.currentTarget.select();
                },
            }
            : {};
    const what_it_is = {
        name: props.name,
        inputMode: props.keyboard ?? 'text',
        'aria-invalid': tells.tells === 'a_fault',
        maxLength: props.max_length,
        placeholder: props.placeholder,
        disabled: props.inert === true,
    };
    return (_jsxs("label", { class: "field", "data-state": tells.tells === 'a_fault' ? 'faulty' : 'fine', children: [_jsx("span", { "data-part": "label", children: props.label }), props.lines === 'many' ? (_jsx("textarea", { rows: 2, ...what_it_is, ...what_it_holds })) : (_jsx("input", { autocomplete: props.autocomplete ?? 'off', ...what_it_is, ...what_it_holds })), tells.tells === 'a_hint' && _jsx("small", { "data-part": "hint", children: tells.text }), tells.tells === 'a_fault' && (_jsx("small", { "data-part": "fault", role: "alert", children: tells.text }))] }));
};
