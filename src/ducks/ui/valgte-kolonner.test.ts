import {
    ActionTypeKeys,
    antallKolonnerForSkjermbredde,
    initialStateMinOversikt,
    Kolonne,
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
    Kolonne.FODELAND
];

const oppdater = (state: ValgteKolonnerState, standardAntall?: number) =>
    valgteKolonnerReducer(state, {type: ActionTypeKeys.OPPDATER_VALGTE_ALTERNATIV, kolonner: mulige, standardAntall});

const velg = (state: ValgteKolonnerState, kolonne: Kolonne) =>
    valgteKolonnerReducer(state, {type: ActionTypeKeys.VELG_ALTERNATIV, kolonne});

const avvelg = (state: ValgteKolonnerState, kolonne: Kolonne) =>
    valgteKolonnerReducer(state, {type: ActionTypeKeys.AVVELG_ALTERNATIV, kolonne});

describe('valgteKolonnerReducer OPPDATER_VALGTE_ALTERNATIV', () => {
    it('bruker standardantall når brukeren ikke har valgt kolonner selv', () => {
        expect(oppdater(initialStateMinOversikt, 5).valgte).toHaveLength(5);
    });

    it('bruker 3 som standard når standardantall mangler', () => {
        expect(oppdater(initialStateMinOversikt).valgte).toHaveLength(3);
    });

    it('bruker standardantall selv om færre kolonner var mulige ved forrige oppdatering', () => {
        const medFaMulige = valgteKolonnerReducer(initialStateMinOversikt, {
            type: ActionTypeKeys.OPPDATER_VALGTE_ALTERNATIV,
            kolonner: mulige.slice(0, 2),
            standardAntall: 5
        });
        expect(oppdater(medFaMulige, 5).valgte).toHaveLength(5);
    });

    it('beholder antall brukeren har valgt selv om det er færre enn standard', () => {
        const state = avvelg(oppdater(initialStateMinOversikt, 5), mulige[0]);
        expect(oppdater(state, 5).valgte).toHaveLength(4);
    });

    it('beholder antall brukeren har valgt selv om det er flere enn standard', () => {
        let state = oppdater(initialStateMinOversikt, 3);
        state = velg(velg(velg(velg(state, mulige[3]), mulige[4]), mulige[5]), mulige[6]);
        expect(oppdater(state, 3).valgte).toHaveLength(7);
    });
});

describe('antallKolonnerForSkjermbredde', () => {
    it.each([
        [1280, 3, 4],
        [1439, 3, 4],
        [1440, 4, 6],
        [1919, 4, 6],
        [1920, 5, 7],
        [2560, 5, 7]
    ])('skjermbredde %i gir standard %i og maks %i', (bredde, standard, maks) => {
        expect(antallKolonnerForSkjermbredde(bredde)).toEqual({standard, maks});
    });
});
