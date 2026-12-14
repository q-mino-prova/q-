import { jsx as _jsx } from "preact/jsx-runtime";
// Details (WEB-27): folded, open; the machine's words one level down.
import { Details } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
const system = the_gallery.samples.the_system;
export default { title: 'Design/Details', component: Details };
export const folded = {
    render: () => _jsx(Details, { title: system.details, children: system.the_details }),
};
export const open = {
    render: () => (_jsx(Details, { title: system.details, open: true, children: system.the_details })),
};
