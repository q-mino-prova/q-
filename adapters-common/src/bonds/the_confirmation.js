import * as zz from '@q-mino/domains/library';
/** The entries of a read's snapshot, its first event; none for a refused input. */
const the_entries_of = async (events) => {
    for await (const event of events)
        return event.event === 'snapshot' ? event.entries : [];
    return [];
};
/** The last event of a stream, once it ends: a command's outcome. */
const the_last_of = async (events) => {
    let last = undefined;
    for await (const event of events)
        last = event;
    return last;
};
/** The path of the address book's use case, the scope of its operations (DOM-11) and its fingerprint (LIB-10). */
const noting = 'bonds/address_book/usecase/note_a_letter_of_theirs';
/**
 * The confirmation at a later letter (BND-5): the bond kept at the mailbox
 * the letter came to, with the key that signed it, its confirmation
 * awaited, notes the letter, under the letter's identity in the use case's
 * scope (a letter handed again meets its operation, DOM-11). A mailbox of
 * no bond, another key (a known key outside its bond, PER-25), a bond
 * confirmed already: nothing, no read of the command.
 */
export const the_confirmation_by_a_letter = (wiring) => async (came) => {
    const when = () => ({
        now: wiring.clock.now(),
        time_zone: wiring.clock.time_zone,
    });
    const [here] = await the_entries_of(wiring.address_book.the_bond_at_my_mailbox(when(), { deposit_address: came.mailbox }));
    if (here?.their_face.key !== came.face)
        return;
    const [card] = await the_entries_of(wiring.address_book.a_bond(when(), { bond_id: here.id }));
    if (card?.confirmation.state !== 'awaited')
        return;
    const input = { bond_id: here.id, key: came.face };
    await the_last_of(wiring.address_book.note_a_letter_of_theirs({
        ...when(),
        operation: { id: zz.operation_id.parse(came.letter), scope: noting },
        correlation: zz.correlation.parse(came.letter),
        fingerprint: zz.fingerprint_of({ path: noting, input }),
    }, input));
};
