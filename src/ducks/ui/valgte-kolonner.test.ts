import {
    ActionTypeKeys,
    initialStateMinOversikt,
    Kolonne,
    OversiktType,
    STANDARD_ANTALL_KOLONNER,
    valgteKolonnerReducer,
    ValgteKolonnerState
} from './valgte-kolonner';
import {getMuligeKolonner} from './valgte-kolonner-selectors';
import {initialState as filtervalg} from '../filtrering';
import {HAR_HATT_OPPFOLGING, HAR_IKKE_HATT_OPPFOLGING} from '../../filtrering/filter-konstanter';

describe('oppfølgingskolonner', () => {
    const oppfolgingskolonner = [Kolonne.SISTE_OPPFOLGING, Kolonne.TYPE_OPPFOLGING, Kolonne.NESTE_MOTE];

    it.each([
        [OversiktType.minOversikt, [], []],
        [OversiktType.minOversikt, [HAR_HATT_OPPFOLGING], oppfolgingskolonner],
        [OversiktType.minOversikt, [HAR_IKKE_HATT_OPPFOLGING], [Kolonne.NESTE_MOTE]],
        [OversiktType.enhetensOversikt, [], []],
        [OversiktType.enhetensOversikt, [HAR_HATT_OPPFOLGING], oppfolgingskolonner],
        [OversiktType.enhetensOversikt, [HAR_IKKE_HATT_OPPFOLGING], [Kolonne.NESTE_MOTE]],
        [OversiktType.veilederOversikt, [HAR_HATT_OPPFOLGING], []]
    ])('viser riktige kolonner i %s med hovedvalg %j', (oversikt, ferdigfilterListe, forventet) => {
        const kolonner = getMuligeKolonner({...filtervalg, ferdigfilterListe}, oversikt);
        expect(kolonner.filter(kolonne => oppfolgingskolonner.includes(kolonne))).toEqual(forventet);
    });
});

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
