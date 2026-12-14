// The files of stories the gallery shows (WEB-28), in its order: the design
// system (WEB-34), its foundations and then each component of the design
// (WEB-27), the identity among them (PWA-7); then each screen (WEB-29).
import { the_file_of } from "./a_story.js";
import * as colour from "./stories/colour.stories.js";
import * as type from "./stories/type.stories.js";
import * as space_and_shape from "./stories/space_and_shape.stories.js";
import * as elevation_and_movement from "./stories/elevation_and_movement.stories.js";
import * as identity from "./stories/identity.stories.js";
import * as icon from "./stories/icon.stories.js";
import * as gesture from "./stories/gesture.stories.js";
import * as bar from "./stories/bar.stories.js";
import * as screen from "./stories/screen.stories.js";
import * as face from "./stories/face.stories.js";
import * as badge from "./stories/badge.stories.js";
import * as list from "./stories/list.stories.js";
import * as field from "./stories/field.stories.js";
import * as switch_ from "./stories/switch.stories.js";
import * as choices from "./stories/choices.stories.js";
import * as conversation from "./stories/conversation.stories.js";
import * as card from "./stories/card.stories.js";
import * as section from "./stories/section.stories.js";
import * as details from "./stories/details.stories.js";
import * as empty_state from "./stories/empty_state.stories.js";
import * as notice from "./stories/notice.stories.js";
import * as passing_word from "./stories/passing_word.stories.js";
import * as flaw from "./stories/flaw.stories.js";
import * as strip from "./stories/strip.stories.js";
import * as menu from "./stories/menu.stories.js";
import * as question from "./stories/question.stories.js";
import * as sheet from "./stories/sheet.stories.js";
import * as qr from "./stories/qr.stories.js";
import * as why from "./stories/why.stories.js";
import * as mark from "./stories/mark.stories.js";
import * as slot from "./stories/slot.stories.js";
import * as the_app from "./stories/screens/the_app.stories.js";
import * as the_first_face from "./stories/screens/the_first_face.stories.js";
import * as the_server from "./stories/screens/the_server.stories.js";
import * as the_theme from "./stories/screens/the_theme.stories.js";
import * as the_introduction from "./stories/screens/the_introduction.stories.js";
import * as the_information from "./stories/screens/the_information.stories.js";
import * as my_contacts from "./stories/screens/my_contacts.stories.js";
import * as a_contact from "./stories/screens/a_contact.stories.js";
import * as the_chat from "./stories/screens/the_chat.stories.js";
import * as the_handshake_in_person from "./stories/screens/the_handshake_in_person.stories.js";
import * as the_handshake_at_a_distance from "./stories/screens/the_handshake_at_a_distance.stories.js";
import * as an_invitation from "./stories/screens/an_invitation.stories.js";
import * as the_extensions from "./stories/screens/the_extensions.stories.js";
import * as an_extension from "./stories/screens/an_extension.stories.js";
import * as a_page from "./stories/screens/a_page.stories.js";
import * as what_happened from "./stories/screens/what_happened.stories.js";
import * as the_strip from "./stories/screens/the_strip.stories.js";
/** The screens (WEB-29), after the components. */
const the_screens = [
    the_app,
    the_first_face,
    the_introduction,
    the_server,
    my_contacts,
    a_contact,
    the_chat,
    the_handshake_in_person,
    the_handshake_at_a_distance,
    an_invitation,
    the_extensions,
    an_extension,
    a_page,
    what_happened,
    the_theme,
    the_information,
    the_strip,
];
export const the_files = [
    colour,
    type,
    space_and_shape,
    elevation_and_movement,
    identity,
    icon,
    gesture,
    bar,
    screen,
    face,
    badge,
    list,
    field,
    switch_,
    choices,
    conversation,
    card,
    section,
    details,
    empty_state,
    notice,
    passing_word,
    flaw,
    strip,
    menu,
    question,
    sheet,
    qr,
    why,
    mark,
    slot,
    ...the_screens,
].map(the_file_of);
