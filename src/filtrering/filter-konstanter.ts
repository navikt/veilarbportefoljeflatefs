import {lag2Sifret, range} from '../utils/utils';
import {Fargekategorinavn} from '../model-interfaces';
import {FargekategoriModell, Hovedmal, InnsatsgruppeGjeldendeVedtak14a} from '../typer/bruker-modell';
import {Dictionary} from '../utils/types/types';

export type CheckboxFilter = {
    label: string;
    className?: string;
    indeterminate?: () => boolean;
};
export type CheckboxFilterMap = Dictionary<CheckboxFilter> | Dictionary<string>;

/* Konstantar for filternamna brukt i OpenSearch */
export const UFORDELTE_BRUKERE = 'UFORDELTE_BRUKERE';
export const NYE_BRUKERE_FOR_VEILEDER = 'NYE_BRUKERE_FOR_VEILEDER';
export const TRENGER_OPPFOLGINGSVEDTAK = 'TRENGER_OPPFOLGINGSVEDTAK';
export const ER_SYKMELDT_MED_ARBEIDSGIVER = 'ER_SYKMELDT_MED_ARBEIDSGIVER';
export const VENTER_PA_SVAR_FRA_NAV = 'VENTER_PA_SVAR_FRA_NAV';
export const VENTER_PA_SVAR_FRA_BRUKER = 'VENTER_PA_SVAR_FRA_BRUKER';
export const MOTER_IDAG = 'MOTER_IDAG';
export const TILTAKSHENDELSER = 'TILTAKSHENDELSER';
export const UTLOPTE_AKTIVITETER = 'UTLOPTE_AKTIVITETER';
export const UTGATTE_VARSEL = 'UTGATTE_VARSEL';
export const UDELT_SAMTALEREFERAT = 'UDELT_SAMTALEREFERAT';
export const KANDIDAT_FOR_UTMELDING = 'KANDIDAT_FOR_UTMELDING';
export const CV_KAN_DELES_STILLING_FRA_NAV = 'CV_KAN_DELES_STILLING_FRA_NAV';
export const IKKE_I_AVTALT_AKTIVITET = 'IKKE_I_AVTALT_AKTIVITET';
export const I_AVTALT_AKTIVITET = 'I_AVTALT_AKTIVITET';
export const UNDER_VURDERING = 'UNDER_VURDERING';
export const HAR_14A_VEDTAK = 'HAR_14A_VEDTAK';
export const HAR_IKKE_14A_VEDTAK = 'HAR_IKKE_14A_VEDTAK';
export const HAR_HATT_OPPFOLGING = 'HAR_HATT_OPPFOLGING';
export const HAR_IKKE_HATT_OPPFOLGING = 'HAR_IKKE_HATT_OPPFOLGING';
export const MINE_HUSKELAPPER = 'MINE_HUSKELAPPER';
export const MINE_FARGEKATEGORIER = 'MINE_FARGEKATEGORIER';
export const FARGEKATEGORI_A = FargekategoriModell.FARGEKATEGORI_A;
export const FARGEKATEGORI_B = FargekategoriModell.FARGEKATEGORI_B;
export const FARGEKATEGORI_C = FargekategoriModell.FARGEKATEGORI_C;
export const FARGEKATEGORI_D = FargekategoriModell.FARGEKATEGORI_D;
export const FARGEKATEGORI_E = FargekategoriModell.FARGEKATEGORI_E;
export const FARGEKATEGORI_F = FargekategoriModell.FARGEKATEGORI_F;
export const INGEN_KATEGORI = FargekategoriModell.INGEN_KATEGORI;

export const alleFargekategoriFilterAlternativer = [
    FARGEKATEGORI_A,
    FARGEKATEGORI_B,
    FARGEKATEGORI_C,
    FARGEKATEGORI_D,
    FARGEKATEGORI_E,
    FARGEKATEGORI_F,
    INGEN_KATEGORI
] as const;

/** Dette er "kunstige" filter som ikkje backend skal bry seg om. Dei finst berre for å gjere det lettare i frontend.
 * Til dømes "samlefilter" som vel alle avhukingsboksar innanfor eit tema. */
export const filterSomIkkeSkalSendesTilBackend = [MINE_FARGEKATEGORIER, HAR_HATT_OPPFOLGING, HAR_IKKE_HATT_OPPFOLGING];

export function lagConfig(data: string | CheckboxFilter): CheckboxFilter {
    if (typeof data === 'string') {
        return {label: data};
    }
    return data;
}

/**
 * Mappar filternamn i OpenSearch til filterlabel for filter i ferdigFilterListe
 *
 * Notasjonen [konstantnamn] hentar ut verdien i konstanten og gjer det
 * lettare å finne ut kvar verdien av konstanten har blitt brukt.
 *
 * [key]-notasjonen heiter "Computed property names" i JavaScript.
 * Les meir her: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer#computed_property_names
 * */
export const ferdigfilterListeLabelTekst = {
    [UFORDELTE_BRUKERE]: 'Ufordelte brukere',
    [NYE_BRUKERE_FOR_VEILEDER]: 'Nye brukere',
    [TRENGER_OPPFOLGINGSVEDTAK]: 'Trenger oppfølgingsvedtak § 14 a',
    [UNDER_VURDERING]: 'Utkast oppfølgingsvedtak § 14 a',
    [ER_SYKMELDT_MED_ARBEIDSGIVER]: 'Sykmeldt med arbeidsgiver',
    [VENTER_PA_SVAR_FRA_NAV]: 'Venter på svar fra Nav',
    [VENTER_PA_SVAR_FRA_BRUKER]: 'Venter på svar fra bruker',
    [MOTER_IDAG]: 'Møte med Nav i dag',
    [TILTAKSHENDELSER]: 'Hendelser på tiltak',
    [UTGATTE_VARSEL]: 'Utgåtte varsel',
    [UDELT_SAMTALEREFERAT]: 'Udelte samtalereferat',
    [CV_KAN_DELES_STILLING_FRA_NAV]: 'CV kan deles (stilling fra Nav)',
    [KANDIDAT_FOR_UTMELDING]: 'Kandidater for avslutning',
    [HAR_HATT_OPPFOLGING]: 'Siste oppfølging',
    [HAR_IKKE_HATT_OPPFOLGING]: 'Har ikke hatt oppfølging',
    [UTLOPTE_AKTIVITETER]: 'Utløpte aktiviteter',
    [IKKE_I_AVTALT_AKTIVITET]: 'Ikke i avtalt aktivitet',
    [I_AVTALT_AKTIVITET]: 'I avtalt aktivitet',
    [MINE_HUSKELAPPER]: 'Huskelapper',
    [MINE_FARGEKATEGORIER]: 'Kategorier'
};

export const fargekategorier = Fargekategorinavn;

export const alder = {
    '0-19': '≤ 19 år',
    '20-24': '20-24 år',
    '25-29': '25-29 år',
    '30-39': '30-39 år',
    '40-49': '40-49 år',
    '50-59': '50-59 år',
    '60-66': '60-66 år',
    '67-70': '67-70 år'
};

export const fodselsdagIMnd = () =>
    range(1, 31, true).reduce(
        (acc, x) => ({
            ...acc,
            [x]: lag2Sifret(x)
        }),
        {}
    );

export const kjonn = {
    K: {label: 'Kvinne'},
    M: {label: 'Mann'}
};

export const barnUnder18Aar = {
    HAR_BARN_UNDER_18_AAR: 'Har foreldreansvar for barn under 18 år'
};

export const manuellBrukerStatus = {
    MANUELL: {label: 'Manuell oppfølging'},
    KRR: {label: 'Reservert i KRR'}
};

export const ensligeForsorgere = {
    OVERGANGSSTONAD: {label: 'Overgangsstønad'}
};

export type AktiviteterFilternokler = {
    [aktivitet in AktiviteterAvtaltMedNav]: AktiviteterValg;
};

export enum AktiviteterAvtaltMedNav {
    SOKEAVTALE = 'SOKEAVTALE',
    STILLING = 'STILLING',
    BEHANDLING = 'BEHANDLING',
    TILTAK = 'TILTAK',
    EGEN = 'EGEN',
    IJOBB = 'IJOBB',
    MOTE = 'MOTE',
    GRUPPEAKTIVITET = 'GRUPPEAKTIVITET',
    UTDANNINGAKTIVITET = 'UTDANNINGAKTIVITET'
}

export const aktiviteter: {[key in AktiviteterAvtaltMedNav]: string} = {
    [AktiviteterAvtaltMedNav.SOKEAVTALE]: 'Avtale om å søke jobber',
    [AktiviteterAvtaltMedNav.STILLING]: 'Stilling bruker skal søke',
    [AktiviteterAvtaltMedNav.BEHANDLING]: 'Medisinsk behandling',
    [AktiviteterAvtaltMedNav.TILTAK]: 'Tiltak gjennom Nav',
    [AktiviteterAvtaltMedNav.EGEN]: 'Jobbrettet egenaktivitet',
    [AktiviteterAvtaltMedNav.IJOBB]: 'Jobb bruker har nå',
    [AktiviteterAvtaltMedNav.MOTE]: 'Møte med Nav',
    [AktiviteterAvtaltMedNav.GRUPPEAKTIVITET]: 'Gruppeaktivitet',
    [AktiviteterAvtaltMedNav.UTDANNINGAKTIVITET]: 'Utdanning og kurs (for enslige forsørgere eller egenfinansiert)'
};

/** Til avanserte filtervalg for AktiviteterAvtaltMedNav */
export enum AktiviteterValg {
    JA = 'JA',
    NEI = 'NEI',
    NA = 'NA'
}

export const initialStateAktiviteterFiltervalg: AktiviteterFilternokler = {
    [AktiviteterAvtaltMedNav.BEHANDLING]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.EGEN]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.GRUPPEAKTIVITET]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.IJOBB]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.MOTE]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.SOKEAVTALE]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.STILLING]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.TILTAK]: AktiviteterValg.NA,
    [AktiviteterAvtaltMedNav.UTDANNINGAKTIVITET]: AktiviteterValg.NA
};

export const cvJobbprofil = {
    HAR_CV_HOS_NAV: {label: 'Har CV hos Nav'},
    HAR_IKKE_CV_HOS_NAV: {label: 'Har ikke CV hos Nav'}
};

export const stillingFraNavFilter = {
    CV_KAN_DELES_STATUS_JA: {label: 'Svart JA til å dele CV med arbeidsgiver'}
};

export const registreringstype = {
    ER_PERMITTERT: {label: 'Er permittert eller kommer til å bli permittert'},
    USIKKER_JOBBSITUASJON: {label: 'Er usikker på jobbsituasjonen min'},
    HAR_BLITT_SAGT_OPP: {label: 'Jeg har blitt sagt opp av arbeidsgiver'},
    DELTIDSJOBB_VIL_MER: {label: 'Har deltidsjobb, men vil jobbe mer'},
    VIL_BYTTE_JOBB: {label: 'Har jobb, men vil bytte'},
    AKKURAT_FULLFORT_UTDANNING: {label: 'Har akkurat fullført utdanning, militærtjeneste eller annet'},
    HAR_SAGT_OPP: {label: 'Har sagt opp eller kommer til å si opp'},
    ALDRI_HATT_JOBB: {label: 'Har aldri vært i jobb'},
    IKKE_VAERT_I_JOBB_SISTE_2_AAR: {label: 'Har ikke vært i jobb de siste 2 årene'},
    KONKURS: {label: 'Arbeidsgiveren min er konkurs'},
    MIDLERTIDIG_JOBB: {label: 'Jeg har fått midlertidig jobb hos en annen arbeidsgiver'},
    NY_JOBB: {label: 'Jeg skal begynne å jobbe hos en annen arbeidsgiver'},
    ANNET: {label: 'Ingen av situasjonene passer for meg'},
    INGEN_DATA: {label: 'Ingen registreringsinformasjon'}
};
export const registreringstypeEtiketter = {
    ...registreringstype,
    INGEN_DATA: {label: 'Situasjon: Ingen registreringsinformasjon'}
};

export const landgruppe = {
    LANDGRUPPE_0: 'Landgruppe 0',
    LANDGRUPPE_1: 'Landgruppe 1',
    LANDGRUPPE_2: 'Landgruppe 2',
    LANDGRUPPE_3: 'Landgruppe 3',
    LANDGRUPPE_UKJENT: 'Ukjent fødeland'
};

export const tolkebehov = {
    TALESPRAAKTOLK: 'Talespråktolk',
    TEGNSPRAAKTOLK: 'Tegnspråktolk'
};

export const landgruppeTooltips = {
    LANDGRUPPE_0: 'Norge',
    LANDGRUPPE_1: 'Vest-Europa (utenom Norge), USA, Canada, Australia og New Zealand',
    LANDGRUPPE_2: 'Østeuropeiske EU-land',
    LANDGRUPPE_3:
        'Asia, Afrika, Amerika (utenom USA og Canada), Øst-Europa (utenfor EU), Oseania (utenom Australia og New Zealand)',
    LANDGRUPPE_UKJENT: 'Mangler informasjon om fødeland'
};

export const utdanning = {
    INGEN_UTDANNING: {label: 'Ingen utdanning'},
    GRUNNSKOLE: {label: 'Grunnskole'},
    VIDEREGAENDE_GRUNNUTDANNING: {label: 'Videregående grunnutdanning (1 til 2 år)'},
    VIDEREGAENDE_FAGBREV_SVENNEBREV: {label: 'Videregående, fagbrev eller svennebrev (3 år eller mer)'},
    HOYERE_UTDANNING_1_TIL_4: {label: 'Høyere utdanning (1 til 4 år)'},
    HOYERE_UTDANNING_5_ELLER_MER: {label: 'Høyere utdanning (5 år eller mer)'},
    INGEN_DATA: {label: 'Ingen registreringsinformasjon'}
};

export const utdanningEtiketter = {
    ...utdanning,
    INGEN_DATA: {label: 'Utdanning: Ingen registreringsinformasjon'}
};

export const utdanningGodkjent = {
    JA: 'Ja',
    NEI: 'Nei',
    VET_IKKE: 'Vet ikke',
    INGEN_DATA: 'Ingen registreringsinformasjon'
};

export const utdanningBestatt = {
    JA: 'Ja',
    NEI: 'Nei',
    INGEN_DATA: 'Ingen registreringsinformasjon'
};

export const ulesteEndringer = {
    ULESTE_ENDRINGER: 'Uleste endringer'
};

export const hendelserLabels = {
    MAL: 'Endring i mål',
    NY_STILLING: 'En jobb jeg vil søke på',
    NY_IJOBB: 'Jobb jeg har nå',
    NY_EGEN: 'Jobbrettet egenaktivitet',
    NY_BEHANDLING: 'Medisinsk behandling',

    FULLFORT_STILLING: 'En jobb jeg vil søke på',
    FULLFORT_IJOBB: 'Jobb jeg har nå',
    FULLFORT_EGEN: 'Jobbrettet egenaktivitet',
    FULLFORT_BEHANDLING: 'Medisinsk behandling',
    FULLFORT_SOKEAVTALE: 'Avtale om å søke jobber',

    AVBRUTT_STILLING: 'En jobb jeg vil søke på',
    AVBRUTT_IJOBB: 'Jobb jeg har nå',
    AVBRUTT_EGEN: 'Jobbrettet egenaktivitet',
    AVBRUTT_BEHANDLING: 'Medisinsk behandling',
    AVBRUTT_SOKEAVTALE: 'Avtale om å søke jobber'
};

/** Tekstar for filteret sisteEndringKategori, aka "Siste endring av bruker"*/
export const hendelserEtikett = {
    ULESTE_ENDRINGER: 'Uleste endringer (Siste endring av bruker)',
    MAL: 'Endring i mål',
    NY_STILLING: 'Aktivitet lagt til: En jobb jeg vil søke på',
    NY_IJOBB: 'Aktivitet lagt til: Jobb jeg har nå',
    NY_EGEN: 'Aktivitet lagt til: Jobbrettet egenaktivitet',
    NY_BEHANDLING: 'Aktivitet lagt til: Medisinsk behandling',

    FULLFORT_STILLING: 'Aktivitet fullført: En jobb jeg vil søke på',
    FULLFORT_IJOBB: 'Aktivitet fullført: Jobb jeg har nå',
    FULLFORT_EGEN: 'Aktivitet fullført: Jobbrettet egenaktivitet',
    FULLFORT_BEHANDLING: 'Aktivitet fullført: Medisinsk behandling',
    FULLFORT_SOKEAVTALE: 'Aktivitet fullført: Avtale om å søke jobber',

    AVBRUTT_STILLING: 'Aktivitet avbrutt: En jobb jeg vil søke på',
    AVBRUTT_IJOBB: 'Aktivitet avbrutt: Jobb jeg har nå',
    AVBRUTT_EGEN: 'Aktivitet avbrutt: Jobbrettet egenaktivitet',
    AVBRUTT_BEHANDLING: 'Aktivitet avbrutt: Medisinsk behandling',
    AVBRUTT_SOKEAVTALE: 'Aktivitet avbrutt: Avtale om å søke jobber'
};

export const gjeldendeVedtak14a = {
    [HAR_14A_VEDTAK]: {label: 'Har gjeldende vedtak § 14 a'},
    [HAR_IKKE_14A_VEDTAK]: {label: 'Har ikke gjeldende vedtak § 14 a'}
};

export enum AAPFilterArena {
    HAR_AAP_ORDINAR_I_ARENA = 'HAR_AAP_ORDINAR',
    HAR_AAP_UNNTAK_I_ARENA = 'HAR_AAP_UNNTAK'
}

export const aapIArenaFilter = {
    [AAPFilterArena.HAR_AAP_ORDINAR_I_ARENA]: {label: 'AAP ordinær (Arena)'},
    [AAPFilterArena.HAR_AAP_UNNTAK_I_ARENA]: {label: 'AAP unntak (Arena)'}
};

export enum AAPFilterKelvin {
    HAR_AAP_I_KELVIN = 'HAR_AAP'
}

export const aapIKelvinFilter = {
    [AAPFilterKelvin.HAR_AAP_I_KELVIN]: {label: 'AAP (Kelvin)'}
};

export enum TiltakspengerFilterArena {
    HAR_TILTAKSPENGER = 'HAR_TILTAKSPENGER'
}

export const tiltakspengerFilterArena = {
    [TiltakspengerFilterArena.HAR_TILTAKSPENGER]: {label: 'Tiltakspenger (Arena)'}
};

export enum TiltakspengerFilter {
    HAR_TILTAKSPENGER = 'HAR_TILTAKSPENGER'
}

export const tiltakspengerFilter = {
    [TiltakspengerFilter.HAR_TILTAKSPENGER]: {label: 'Tiltakspenger (TPSAK)'}
};

export enum UngdomsprogramytelseFilter {
    HAR_UNGDOMSPROGRAMYTELSE = 'HAR_UNGDOMSPROGRAMYTELSE'
}

export const ungdomsprogramytelseFilter = {
    [UngdomsprogramytelseFilter.HAR_UNGDOMSPROGRAMYTELSE]: {label: 'Ungdomsprogramytelse (UNG-SAK)'}
};

export enum UforetrygdFilter {
    HAR_UFORETRYGD = 'HAR_UFORETRYGD'
}

export const uforetrygdFilter = {
    [UforetrygdFilter.HAR_UFORETRYGD]: {label: 'Uføretrygd'}
};

export enum SykmeldtFilter {
    ER_SYKMELDT_MED_ARBEIDSGIVER = 'ER_SYKMELDT_MED_ARBEIDSGIVER',
    ER_SYKMELDT_UTEN_ARBEIDSGIVER = 'ER_SYKMELDT_UTEN_ARBEIDSGIVER',
    IKKE_SYKMELDT = 'IKKE_SYKMELDT'
}

export const sykmeldtFilter = {
    [SykmeldtFilter.ER_SYKMELDT_MED_ARBEIDSGIVER]: {label: 'Sykmeldt med arbeidsgiver'},
    [SykmeldtFilter.ER_SYKMELDT_UTEN_ARBEIDSGIVER]: {label: 'Sykmeldt uten arbeidsgiver'},
    [SykmeldtFilter.IKKE_SYKMELDT]: {label: 'Ikke sykmeldt'}
};

export enum DagpengerFilterArena {
    HAR_DAGPENGER_ORDINAR_ARENA = 'HAR_DAGPENGER_ORDINAER',
    HAR_DAGPENGER_MED_PERMITTERING_ARENA = 'HAR_DAGPENGER_MED_PERMITTERING',
    HAR_DAGPENGER_MED_PERMITTERING_FISKEINDUSTRI_ARENA = 'HAR_DAGPENGER_MED_PERMITTERING_FISKEINDUSTRI',
    HAR_DAGPENGER_LONNSGARANTIMIDLER_ARENA = 'HAR_DAGPENGER_LONNSGARANTIMIDLER'
}

export const dagpengerArenaFilter = {
    [DagpengerFilterArena.HAR_DAGPENGER_ORDINAR_ARENA]: {label: 'Ordinære dagpenger (Arena)'},
    [DagpengerFilterArena.HAR_DAGPENGER_MED_PERMITTERING_ARENA]: {label: 'Dagpenger under permittering (Arena)'},
    [DagpengerFilterArena.HAR_DAGPENGER_MED_PERMITTERING_FISKEINDUSTRI_ARENA]: {
        label: 'Dagpenger v/perm fiskeindustri (Arena)'
    },
    [DagpengerFilterArena.HAR_DAGPENGER_LONNSGARANTIMIDLER_ARENA]: {label: 'Lønnsgarantimidler dagpenger (Arena)'}
};

export enum DagpengerFilter {
    HAR_DAGPENGER_ORDINAR = 'HAR_DAGPENGER_ORDINAER',
    HAR_DAGPENGER_MED_PERMITTERING = 'HAR_DAGPENGER_MED_PERMITTERING',
    HAR_DAGPENGER_MED_PERMITTERING_FISKEINDUSTRI = 'HAR_DAGPENGER_MED_PERMITTERING_FISKEINDUSTRI'
}

export const dagpengerFilter = {
    [DagpengerFilter.HAR_DAGPENGER_ORDINAR]: {label: 'Ordinære dagpenger (DPSAK)'},
    [DagpengerFilter.HAR_DAGPENGER_MED_PERMITTERING]: {label: 'Dagpenger under permittering (DPSAK)'},
    [DagpengerFilter.HAR_DAGPENGER_MED_PERMITTERING_FISKEINDUSTRI]: {
        label: 'Dagpenger v/perm fiskeindustri (DPSAK)'
    }
};

export enum IngenYtelserFilter {
    HAR_INGEN_YTELSER = 'HAR_INGEN_YTELSER'
}
export const ingenYtelserFilter = {
    [IngenYtelserFilter.HAR_INGEN_YTELSER]: {
        label: 'Ingen livsoppholdsytelser'
    }
};

export enum ArbeidssokerregisteretFilter {
    HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET = 'HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET',
    HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET = 'HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET'
}
export const arbeidssoekerregisteretFilter = {
    [ArbeidssokerregisteretFilter.HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET]: {
        label: 'Har aktiv arbeidssøkerperiode'
    },
    [ArbeidssokerregisteretFilter.HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET]: {
        label: 'Har ikke aktiv arbeidssøkerperiode'
    }
};

/** Lange namn på innsatsgrupper.
 * Brukt i nedtrekksmeny for filtervalg + filtertags. */
export const innsatsgruppeGjeldendeVedtak14a: {[key in InnsatsgruppeGjeldendeVedtak14a]: string} = {
    [InnsatsgruppeGjeldendeVedtak14a.STANDARD_INNSATS]: 'Gode muligheter (standard)',
    [InnsatsgruppeGjeldendeVedtak14a.SITUASJONSBESTEMT_INNSATS]: 'Trenger veiledning (situasjonsbestemt)',
    [InnsatsgruppeGjeldendeVedtak14a.SPESIELT_TILPASSET_INNSATS]:
        'Trenger veiledning, nedsatt arbeidsevne (spesielt tilpasset)',
    [InnsatsgruppeGjeldendeVedtak14a.GRADERT_VARIG_TILPASSET_INNSATS]:
        'Jobbe delvis (delvis varig tilpasset, kun ny løsning)',
    [InnsatsgruppeGjeldendeVedtak14a.VARIG_TILPASSET_INNSATS]: 'Liten mulighet til å jobbe (varig tilpasset)'
};

export const hovedmalGjeldendeVedtak14a = {
    [Hovedmal.SKAFFE_ARBEID]: {label: 'Skaffe arbeid'},
    [Hovedmal.BEHOLDE_ARBEID]: {label: 'Beholde arbeid'},
    [Hovedmal.OKE_DELTAKELSE]: {label: 'Øke deltakelse eller mål om arbeid (kun Arena)'}
};

export const hovedmalGjeldendeVedtak14aFiltertagtekst = {
    [Hovedmal.SKAFFE_ARBEID]: {label: 'Skaffe arbeid § 14 a'},
    [Hovedmal.BEHOLDE_ARBEID]: {label: 'Beholde arbeid § 14 a'},
    [Hovedmal.OKE_DELTAKELSE]: {label: 'Øke deltakelse eller mål om arbeid (kun Arena)'}
};

export const filterKonstanter = {
    ferdigfilterListe: ferdigfilterListeLabelTekst,
    alder,
    fodselsdagIMnd,
    kjonn,
    landgruppe,
    aktiviteter,
    manuellBrukerStatus,
    registreringstype,
    cvJobbprofil,
    utdanning,
    utdanningBestatt,
    utdanningGodkjent,
    hendelserEtikett,
    hendelserLabels,
    ulesteEndringer,
    tolkebehov,
    stillingFraNavFilter,
    gjeldendeVedtak14a,
    ensligeForsorgere,
    barnUnder18Aar,
    fargekategorier,
    innsatsgruppeGjeldendeVedtak14a,
    hovedmalGjeldendeVedtak14a: hovedmalGjeldendeVedtak14aFiltertagtekst,
    ytelseAapArena: aapIArenaFilter,
    ytelseAapKelvin: aapIKelvinFilter,
    ytelseTiltakspengerArena: tiltakspengerFilterArena,
    ytelseTiltakspenger: tiltakspengerFilter,
    ytelseDagpengerArena: dagpengerArenaFilter,
    ytelseDagpenger: dagpengerFilter,
    ytelseUngdomsprogram: ungdomsprogramytelseFilter,
    ytelseUforetrygd: uforetrygdFilter,
    ingenYtelser: ingenYtelserFilter,
    sykmeldt: sykmeldtFilter,
    arbeidssoekerregisteret: arbeidssoekerregisteretFilter
};
