import {
    ActionTypeKeys,
    initialStateMinOversikt,
    Kolonne,
    STANDARD_ANTALL_KOLONNER,
    valgteKolonnerReducer,
    ValgteKolonnerState
} from './valgte-kolonner';

const mulige = [
    Kolonne.TILDELT_TIDSPUNKT,
    Kolonne.UTLOPTE_AKTIVITETER,
    Kolonne.OPPFOLGING_STARTET,
    Kolonne.VEILEDER,
    Kolonne.NAVIDENT,
    Kolonne.BOSTED_KOMMUNE,
    Kolonne.BOSTED_BYDEL,
    Kolonne.FODELAND,
    Kolonne.AVTALT_AKTIVITET
];

const oppdater = (state: ValgteKolonnerState, kolonner: Kolonne[] = mulige) =>
    valgteKolonnerReducer(state, {type: ActionTypeKeys.OPPDATER_VALGTE_ALTERNATIV, kolonner});

const avvelg = (state: ValgteKolonnerState, kolonne: Kolonne) =>
    valgteKolonnerReducer(state, {type: ActionTypeKeys.AVVELG_ALTERNATIV, kolonne});

describe('valgteKolonnerReducer OPPDATER_VALGTE_ALTERNATIV', () => {
    it('bruker standardantall når brukeren ikke har valgt kolonner selv', () => {
        expect(oppdater(initialStateMinOversikt).valgte).toHaveLength(STANDARD_ANTALL_KOLONNER);
    });

    it('bruker standardantall selv om færre kolonner var mulige ved forrige oppdatering', () => {
        const medFaMulige = oppdater(initialStateMinOversikt, mulige.slice(0, 2));
        expect(oppdater(medFaMulige).valgte).toHaveLength(STANDARD_ANTALL_KOLONNER);
    });

    it('beholder antall brukeren har valgt', () => {
        let state = oppdater(initialStateMinOversikt);
        for (const kolonne of mulige.slice(0, 4)) {
            state = avvelg(state, kolonne);
        }
        expect(oppdater(state).valgte).toHaveLength(STANDARD_ANTALL_KOLONNER - 4);
    });
});
