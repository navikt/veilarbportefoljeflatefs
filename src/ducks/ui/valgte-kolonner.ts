import {Dispatch} from 'redux';
import {getMuligeKolonner} from './valgte-kolonner-selectors';
import {FiltervalgModell} from '../../typer/filtervalg-modell';

export enum ActionTypeKeys {
    VELG_ALTERNATIV = 'valgteKolonner/velg_alternativ',
    AVVELG_ALTERNATIV = 'valgteKolonner/avvelg_alternativ',
    OPPDATER_VALGTE_ALTERNATIV = 'valgteKolonner/oppdater_valgte_alternativ',
    OPPDATER_MULIGE_ALTERNATIV = 'valgteKolonner/oppdater_mulige_alternativ',
    LUKK_INFOPANEL = 'valgteKolonner/lukk_infopanel',
    OTHER_ACTION = '__OTHER_ACTION__'
}

export enum Kolonne {
    OPPFOLGING_STARTET = 'oppfolgingstartet',
    TILDELT_TIDSPUNKT = 'tildeltTidspunkt',
    VEILEDER = 'veileder',
    NAVIDENT = 'navident',
    UTLOPTE_AKTIVITETER = 'utlopteaktiviteter',
    AVTALT_AKTIVITET = 'avtaltaktivitet',
    VENTER_SVAR_FRA_NAV_DATO = 'venter_svar_fra_nav_dato',
    VENTER_SVAR_FRA_BRUKER_DATO = 'venter_svar_fra_bruker_dato',
    UTLOP_YTELSE = 'utlopytelse',
    YTELSE_ARENA_GJENSTAENDE_UKER_RETTIGHET_DAGPENGER = 'gjenstaende_uker_rettighet_dagpenger',
    YTELSE_ARENA_GJENSTAENDE_UKER_VEDTAK_TILTAKSPENGER = 'gjenstaende_uker_vedtak_tiltakspenger',
    YTELSE_ARENA_VURDERINGSFRIST_AAP = 'vurderingsfrist_ytelse',
    YTELSE_ARENA_YTELSESTYPE_AAP = 'type_ytelse',
    YTELSE_ARENA_VEDTAKSPERIODE_AAP = 'vedtaksperiode',
    YTELSE_ARENA_RETTIGHETSPERIODE_AAP = 'rettighetsperiode',
    UTLOP_AKTIVITET = 'utlopaktivitet',
    START_DATO_AKTIVITET = 'aktivitet_start',
    NESTE_START_DATO_AKTIVITET = 'neste_aktivitet_start',
    FORRIGE_START_DATO_AKTIVITET = 'forrige_aktivitet_start',
    MOTER_IDAG = 'moterMedNavIdag',
    MOTER_VARIGHET = 'moter_varighet',
    MOTE_ER_AVTALT = 'mote_avtalt',
    VEDTAKSTATUS_ENDRET = 'vedtakstatus_endret',
    VEDTAKSTATUS = 'vedtakstatus',
    ANSVARLIG_VEILEDER_FOR_VEDTAK = 'ansvarlig_veileder_for_vedtak',
    SISTE_ENDRING = 'siste_endring',
    SISTE_ENDRING_DATO = 'siste_endring_dato',
    FODELAND = 'fodeland',
    STATSBORGERSKAP = 'statsborgerskap',
    STATSBORGERSKAP_GYLDIG_FRA = 'statsborgerskap_gyldig_fra',
    BOSTED_KOMMUNE = 'bosted_kommune',
    BOSTED_BYDEL = 'bosted_bydel',
    BOSTED_SIST_OPPDATERT = 'bosted_sist_oppdatert',
    TOLKEBEHOV = 'tolkebehov',
    TOLKESPRAK = 'tolkebehov_spraak',
    TOLKEBEHOV_SIST_OPPDATERT = 'tolkebehov_sist_oppdatert',
    CV_SVARFRIST = 'cv_svarfrist',
    GJELDENDE_VEDTAK_14A_INNSATSGRUPPE = 'gjeldende_vedtak_14a_innsatsgruppe',
    GJELDENDE_VEDTAK_14A_HOVEDMAL = 'gjeldende_vedtak_14a_hovedmal',
    GJELDENDE_VEDTAK_14A_VEDTAKSDATO = 'gjeldende_vedtak_14a_vedtaksdato',
    ENSLIGE_FORSORGERE_UTLOP_OVERGANGSSTONAD = 'utlop_overgangsstonad',
    ENSLIGE_FORSORGERE_VEDTAKSPERIODE = 'type_vedtaksperiode',
    ENSLIGE_FORSORGERE_AKIVITETSPLIKT = 'om_aktivitetsplikt',
    ENSLIGE_FORSORGERE_OM_BARNET = 'om_barnet',
    BARN_UNDER_18_AAR = 'har_barn_under_18',
    UTDANNING_OG_SITUASJON_SIST_ENDRET = 'utdanning_og_situasjon_sist_endret',
    HUSKELAPP_FRIST = 'huskelapp_frist',
    HUSKELAPP_KOMMENTAR = 'huskelapp_kommentar',
    HUSKELAPP_SIST_ENDRET = 'huskelapp_sist_endret',
    TILTAKSHENDELSE_LENKE = 'tiltakshendelse_lenke',
    TILTAKSHENDELSE_DATO_OPPRETTET = 'tiltakshendelse_dato_opprettet',
    FILTERHENDELSE_LENKE = 'filterhendelse_lenke',
    FILTERHENDELSE_DATO_OPPRETTET = 'filterhendelse_dato_opprettet',
    FILTERHENDELSE_DATO_FRIST = 'filterhendelse_dato_frist',
    AAP_KELVIN_TOM_VEDTAKSDATO = 'aap_kelvin_tom_vedtaksdato',
    AAP_KELVIN_MAKSDATO = 'aap_kelvin_maksdato',
    AAP_KELVIN_RETTIGHET = 'aap_kelvin_rettighetstype',
    TILTAKSPENGER_VEDTAKSDATO_TOM = 'tiltakspenger_vedtaksdato_tom',
    TILTAKSPENGER_RETTIGHET = 'tiltakspenger_rettighet',
    DAGPENGER_STANS = 'dagpenger_stans',
    DAGPENGER_ANTALL_RESTERENDE_DAGER = 'dagpenger_antall_resterende_dager',
    DAGPENGER_RETTIGHETSTYPE = 'dagpenger_rettighetstype',
    UNGDOMSPROGRAM_STARTDATO = 'ungdomsprogram_startdato',
    UNGDOMSPROGRAM_MAKSDATO = 'ungdomsprogram_maksdato',
    UNGDOMSPROGRAM_SLUTTDATO = 'ungdomsprogram_sluttdato',
    UNGDOMSPROGRAM_RETTIGHET = 'ungdomsprogram_rettighet',
    UFORETRYGD_VIRKNINGSDATO = 'uforetrygd_virkningsdato',
    UFORETRYGD_UFOREGRAD = 'uforetrygd_uforegrad',
    SYKMELDT_STARTDATO = 'sykmeldt_startdato',
    SYKMELDT_SLUTTDATO = 'sykmeldt_sluttdato',
    SYKMELDT_HAR_ARBEIDSGIVER = 'sykmeldt_har_arbeidsgiver',
    HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET = 'har_aktiv_periode_i_arbeidssokerregisteret',
    HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET = 'har_ikke_aktiv_periode_i_arbeidssokerregisteret'
}

export enum OversiktType {
    minOversikt = 'minOversikt',
    enhetensOversikt = 'enhetensOversikt',
    veilederOversikt = 'veilederOversikt'
}

interface ValgteKolonnerAction {
    type: ActionTypeKeys.VELG_ALTERNATIV | ActionTypeKeys.AVVELG_ALTERNATIV;
    kolonne: Kolonne;
}

interface OppdaterValgteKolonnerAction {
    type: ActionTypeKeys.OPPDATER_VALGTE_ALTERNATIV | ActionTypeKeys.OPPDATER_MULIGE_ALTERNATIV;
    kolonner: Kolonne[];
    standardAntall?: number;
}

interface LukkInfopanelAction {
    type: ActionTypeKeys.LUKK_INFOPANEL;
}

interface OtherAction {
    type: ActionTypeKeys.OTHER_ACTION;
}

type ValgteKolonnerActions = ValgteKolonnerAction | OppdaterValgteKolonnerAction | LukkInfopanelAction | OtherAction;

export interface ValgteKolonnerState {
    valgte: Kolonne[];
    mulige: Kolonne[];
    antallValgtAvBruker: number;
    lukketInfopanel: boolean;
}

export const initialStateEnhetensOversikt: ValgteKolonnerState = {
    valgte: [],
    mulige: [],
    antallValgtAvBruker: 0,
    lukketInfopanel: false
};

export const initialStateMinOversikt: ValgteKolonnerState = {
    valgte: [],
    mulige: [],
    antallValgtAvBruker: 0,
    lukketInfopanel: false
};

interface AntallKolonner {
    standard: number;
    maks: number;
}

export function antallKolonnerForSkjermbredde(skjermbredde: number): AntallKolonner {
    if (skjermbredde >= 1920) {
        return {standard: 8, maks: 8};
    }
    if (skjermbredde >= 1440) {
        return {standard: 7, maks: 8};
    }
    return {standard: 5, maks: 8};
}

function addIfNotExists(kolonne: Kolonne, kolonner: Kolonne[]): Kolonne[] {
    if (kolonner.includes(kolonne)) {
        return kolonner;
    }
    return [...kolonner, kolonne];
}

export function valgteKolonnerReducer(state = initialStateMinOversikt, action: ValgteKolonnerActions) {
    switch (action.type) {
        case ActionTypeKeys.VELG_ALTERNATIV: {
            const valgte = addIfNotExists(action.kolonne, state.valgte);
            return {...state, valgte, antallValgtAvBruker: valgte.length};
        }
        case ActionTypeKeys.AVVELG_ALTERNATIV: {
            const valgte = state.valgte.filter(alternativ => alternativ !== action.kolonne);
            return {...state, valgte, antallValgtAvBruker: valgte.length};
        }
        case ActionTypeKeys.OPPDATER_VALGTE_ALTERNATIV: {
            const antall = state.antallValgtAvBruker || (action.standardAntall ?? 3);
            return {...state, valgte: action.kolonner.slice(0, antall)};
        }
        case ActionTypeKeys.OPPDATER_MULIGE_ALTERNATIV:
            return {...state, mulige: action.kolonner};
        case ActionTypeKeys.LUKK_INFOPANEL:
            return {...state, lukketInfopanel: true};
        default:
            return state;
    }
}

export const velgAlternativ = (kolonne: Kolonne, oversiktType: OversiktType) => ({
    type: ActionTypeKeys.VELG_ALTERNATIV,
    kolonne,
    name: oversiktType
});
export const avvelgAlternativ = (kolonne: Kolonne, oversiktType: OversiktType) => ({
    type: ActionTypeKeys.AVVELG_ALTERNATIV,
    kolonne,
    name: oversiktType
});

export const oppdaterKolonneAlternativer = (
    dispatch: Dispatch<OppdaterValgteKolonnerAction>,
    filterValg: FiltervalgModell,
    oversiktType: OversiktType
) => {
    const nyeMuligeAlternativer = getMuligeKolonner(filterValg, oversiktType);

    dispatch({
        type: ActionTypeKeys.OPPDATER_MULIGE_ALTERNATIV,
        kolonner: nyeMuligeAlternativer,
        name: oversiktType
    });

    dispatch({
        type: ActionTypeKeys.OPPDATER_VALGTE_ALTERNATIV,
        kolonner: nyeMuligeAlternativer,
        standardAntall: antallKolonnerForSkjermbredde(window.innerWidth).standard,
        name: oversiktType
    });
};
