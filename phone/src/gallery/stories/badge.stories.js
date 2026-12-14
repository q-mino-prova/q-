import { jsx as _jsx, jsxs as _jsxs } from "preact/jsx-runtime";
// Badge (WEB-27): a count to attend to, small and large; quiet; a fault's; a dot.
import { Badge } from '@q-mino/adapters-web/design';
import { the_gallery } from "../../texts/index.js";
const system = the_gallery.samples.the_system;
export default { title: 'Design/Badge', component: Badge };
export const the_badges = {
    render: () => (_jsxs("p", { class: "gallery-row", children: [_jsx(Badge, { count: 2, named: system.to_read(2) }), _jsx(Badge, { count: 12, named: system.to_read(12) }), _jsx(Badge, { count: 120, named: system.to_read(120) }), _jsx(Badge, { count: 3, named: system.to_read(3), kind: "quiet" }), _jsx(Badge, { count: 1, named: system.to_read(1), kind: "fault" }), _jsx(Badge, { named: system.to_read(1) })] })),
};
