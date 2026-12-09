import {ReactNode} from 'react';
import {Kolonne} from '../ducks/ui/valgte-kolonner';
import {Sorteringsfelt} from '../typer/kolonnesortering';
import {BrukerModell} from '../typer/bruker-modell';
import {Filtervalg, FiltervalgModell} from '../typer/filtervalg-modell';
import {CV_KAN_DELES_STILLING_FRA_NAV, KANDIDAT_FOR_UTMELDING} from '../filtrering/filter-konstanter';
import {
    filtrertPaDagpengerArenaFilterMedPermittering,
    filtrertPaDagpengerArenaFilterUtenPermittering
} from '../utils/dagpengerArenaKolonneUtils';
import {
    filtrertPaBeggeAapFilterArena,
    filtrertPaOrdinarAapFilterArena,
    filtrertPaUnntakAapFilterArena
} from '../utils/AapFiltermigreringUtils';
import {VeilederModell} from '../typer/enhet-og-veiledere-modeller';
import {DatoDataCellType} from '../components/tabell/dataCellTypes/DatoDataCellType';
import {TekstDataCellType} from '../components/tabell/dataCellTypes/TekstDataCellType';
import {UkeDataCellType} from '../components/tabell/dataCellTypes/UkeDataCellType';
import {
    bostedBydelEllerUkjent,
    bostedKommuneUtlandEllerUkjent,
    capitalize,
    tolkBehovSpraak,
    ytelsestypetekst
} from '../utils/utils';
import {
    formaterTilNorskDateString,
    formaterVarighetSomTimerOgMinutt,
    oppfolgingStartetDato,
    ukerIgjenTilUtlopsdato
} from '../utils/dato-utils';
import {mapOmAktivitetsPlikt, oppfolingsdatoEnsligeForsorgere} from '../utils/enslig-forsorger';
import {HovedmalNavn, innsatsgruppeNavn} from '../model-interfaces';
import {
    aapArenaRettighetsperiodeUker,
    aapArenaVurderingsfrist,
    barnUnder18AarTekst,
    dagpengerArenaUkerIgjen,
    huskelappForhandsvisning,
    tolkebehovTekst
} from './celleverdier';
import {FnrCelle, HendelseLenkeCelle, NavnCelle, SisteEndringCelle, VeilederNavnCelle} from './celler';

export interface KolonneKontekst {
    filtervalg: FiltervalgModell;
    enhetId: string;
    valgteKolonner: Kolonne[];
    geografiskBosted: Map<string, string>;
    tolkbehovSpraak: Map<string, string>;
    veiledere: VeilederModell[];
}

type VerdiEllerFunksjon<T> = T | ((filtervalg: FiltervalgModell) => T);

export interface KolonneDefinisjon {
    id: string;
    /** Kolonna vises når denne er valgt. Utelates for kolonner som alltid vises. */
    kolonne?: Kolonne;
    /** Returner null for å skjule kolonna. */
    tittel: VerdiEllerFunksjon<string | null>;
    beskrivelse?: VerdiEllerFunksjon<string | undefined>;
    sorteringsfelt?: VerdiEllerFunksjon<Sorteringsfelt | undefined>;
    justering?: Justering;
    celle: (bruker: BrukerModell, kontekst: KolonneKontekst) => ReactNode;
}

export type Justering = 'left' | 'right';

export interface SynligKolonne {
    id: string;
    justering: Justering;
    tittel: string;
    beskrivelse?: string;
    sorteringsfelt?: Sorteringsfelt;
    celle: KolonneDefinisjon['celle'];
}

function hentVerdi<T>(verdi: VerdiEllerFunksjon<T>, filtervalg: FiltervalgModell): T {
    return typeof verdi === 'function' ? (verdi as (filtervalg: FiltervalgModell) => T)(filtervalg) : verdi;
}

const harFerdigfilter = (filtervalg: FiltervalgModell, ferdigfilter: string) =>
    filtervalg[Filtervalg.ferdigfilterListe].includes(ferdigfilter);

/** Rekkefølgen her er rekkefølgen kolonnene vises i tabellen. */
export const kolonner: KolonneDefinisjon[] = [
    {
        id: 'navn',
        tittel: 'Etternavn, fornavn',
        beskrivelse: 'Etternavn, fornavn',
        sorteringsfelt: Sorteringsfelt.ETTERNAVN,
        celle: (bruker, {enhetId}) => <NavnCelle bruker={bruker} enhetId={enhetId} />
    },
    {
        id: 'fnr',
        tittel: 'Fødselsnr.',
        beskrivelse: 'Fødselsnummer',
        sorteringsfelt: Sorteringsfelt.FODSELSNUMMER,
        celle: bruker => <FnrCelle bruker={bruker} />
    },
    {
        id: 'fodeland',
        kolonne: Kolonne.FODELAND,
        tittel: 'Fødeland',
        beskrivelse: 'Landet personen er født i',
        sorteringsfelt: Sorteringsfelt.FODELAND,
        celle: bruker => <TekstDataCellType tekst={bruker.foedeland ? capitalize(bruker.foedeland) : '-'} />
    },
    {
        id: 'statsborgerskap',
        kolonne: Kolonne.STATSBORGERSKAP,
        tittel: 'Statsborgerskap',
        beskrivelse: 'Statsborgerskap personen har',
        sorteringsfelt: Sorteringsfelt.STATSBORGERSKAP,
        celle: bruker => (
            <TekstDataCellType
                tekst={
                    bruker.hovedStatsborgerskap?.statsborgerskap
                        ? capitalize(bruker.hovedStatsborgerskap.statsborgerskap)
                        : '-'
                }
            />
        )
    },
    {
        id: 'statsborgerskap-gyldig-fra',
        kolonne: Kolonne.STATSBORGERSKAP_GYLDIG_FRA,
        tittel: 'Gyldig fra',
        beskrivelse: 'Dato statsborgerskapet er gyldig fra',
        sorteringsfelt: Sorteringsfelt.STATSBORGERSKAP_GYLDIG_FRA,
        celle: bruker => (
            <TekstDataCellType tekst={formaterTilNorskDateString(bruker.hovedStatsborgerskap?.gyldigFra) || '-'} />
        )
    },
    {
        id: 'tolkebehov',
        kolonne: Kolonne.TOLKEBEHOV,
        tittel: 'Tolkebehov',
        beskrivelse: 'Hvilke tolkebehov personen har',
        celle: (bruker, {filtervalg}) => <TekstDataCellType tekst={tolkebehovTekst(filtervalg, bruker)} />
    },
    {
        id: 'tolkesprak',
        kolonne: Kolonne.TOLKESPRAK,
        tittel: 'Tolkespråk',
        beskrivelse: 'Hvilket språk tolken må kunne',
        sorteringsfelt: Sorteringsfelt.TOLKESPRAK,
        celle: (bruker, {filtervalg, tolkbehovSpraak}) => (
            <TekstDataCellType tekst={tolkBehovSpraak(filtervalg, bruker, tolkbehovSpraak)} />
        )
    },
    {
        id: 'tolkebehov-sist-oppdatert',
        kolonne: Kolonne.TOLKEBEHOV_SIST_OPPDATERT,
        tittel: 'Tolkebehov oppdatert',
        beskrivelse: 'Dato for siste oppdatering av tolkebehov',
        sorteringsfelt: Sorteringsfelt.TOLKEBEHOV_SIST_OPPDATERT,
        celle: bruker => (
            <TekstDataCellType tekst={formaterTilNorskDateString(bruker.tolkebehov.sistOppdatert) || '-'} />
        )
    },
    {
        id: 'bosted-kommune',
        kolonne: Kolonne.BOSTED_KOMMUNE,
        tittel: 'Bosted',
        beskrivelse: 'Kommunen personen bor i',
        sorteringsfelt: Sorteringsfelt.BOSTED_KOMMUNE,
        celle: (bruker, {geografiskBosted}) => (
            <TekstDataCellType tekst={bostedKommuneUtlandEllerUkjent(bruker, geografiskBosted)} />
        )
    },
    {
        id: 'bosted-bydel',
        kolonne: Kolonne.BOSTED_BYDEL,
        tittel: 'Bosted detaljer',
        beskrivelse: 'Bydelen personen bor i (om det finnes en)',
        sorteringsfelt: Sorteringsfelt.BOSTED_BYDEL,
        celle: (bruker, {geografiskBosted}) => (
            <TekstDataCellType
                tekst={
                    bruker.geografiskBosted.bostedBydel
                        ? bostedBydelEllerUkjent(bruker.geografiskBosted.bostedBydel, geografiskBosted)
                        : '-'
                }
            />
        )
    },
    {
        id: 'bosted-sist-oppdatert',
        kolonne: Kolonne.BOSTED_SIST_OPPDATERT,
        tittel: 'Bosted oppdatert',
        beskrivelse: 'Dato for siste oppdatering av bosted',
        sorteringsfelt: Sorteringsfelt.BOSTED_SIST_OPPDATERT,
        celle: bruker => (
            <TekstDataCellType tekst={formaterTilNorskDateString(bruker.geografiskBosted.bostedSistOppdatert) || '-'} />
        )
    },
    {
        id: 'oppfolging-startet',
        kolonne: Kolonne.OPPFOLGING_STARTET,
        tittel: 'Oppfølging startet',
        beskrivelse: 'Startdato for pågående oppfølgingsperiode',
        sorteringsfelt: Sorteringsfelt.OPPFOLGING_STARTET,
        celle: bruker => <DatoDataCellType dato={oppfolgingStartetDato(bruker.oppfolgingStartdato)} />
    },
    {
        id: 'tildelt-tidspunkt',
        kolonne: Kolonne.TILDELT_TIDSPUNKT,
        tittel: 'Tildelingsdato',
        beskrivelse: 'Datoen da brukeren ble tildelt veileder',
        sorteringsfelt: Sorteringsfelt.TILDELT_TIDSPUNKT,
        celle: bruker => <DatoDataCellType dato={bruker.tildeltTidspunkt || null} />
    },
    {
        id: 'veileder',
        kolonne: Kolonne.VEILEDER,
        tittel: 'Veileder',
        celle: (bruker, {veiledere}) => <VeilederNavnCelle bruker={bruker} veiledere={veiledere} />
    },
    {
        id: 'navident',
        kolonne: Kolonne.NAVIDENT,
        tittel: 'Nav-ident',
        beskrivelse: 'Nav-ident på tildelt veileder',
        sorteringsfelt: Sorteringsfelt.NAVIDENT,
        celle: bruker => <TekstDataCellType tekst={bruker.veilederId ?? ''} />
    },
    {
        id: 'dagpenger-arena-gjenstaende-uker-rettighet',
        kolonne: Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_RETTIGHET_DAGPENGER,
        tittel: 'Gjenstående uker rettighet dagpenger (Arena)',
        beskrivelse: 'Gjenstående uker av rettighetsperioden for dagpenger (Arena)',
        sorteringsfelt: ({ytelseDagpengerArena}) => {
            if (filtrertPaDagpengerArenaFilterMedPermittering(ytelseDagpengerArena)) {
                return Sorteringsfelt.DAGPENGER_PERM_UTLOP_UKE;
            }
            if (filtrertPaDagpengerArenaFilterUtenPermittering(ytelseDagpengerArena)) {
                return Sorteringsfelt.DAGPENGER_UTLOP_UKE;
            }
            return undefined;
        },
        justering: 'right',
        celle: (bruker, {filtervalg}) => (
            <UkeDataCellType ukerIgjen={dagpengerArenaUkerIgjen(bruker, filtervalg)} minVal={2} />
        )
    },
    {
        id: 'tiltakspenger-arena-gjenstaende-uker-vedtak',
        kolonne: Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_VEDTAK_TILTAKSPENGER,
        tittel: 'Gjenstående uker vedtak tiltakspenger',
        beskrivelse: 'Gjenstående uker på gjeldende vedtak tiltakspenger (Arena)',
        sorteringsfelt: Sorteringsfelt.UTLOPSDATO_AAP_OG_TILTAKSPENGER_ARENA,
        justering: 'right',
        celle: bruker => (
            <UkeDataCellType ukerIgjen={ukerIgjenTilUtlopsdato(bruker.ytelser.ytelserArena.utlopsdato)} minVal={2} />
        )
    },
    {
        id: 'aap-arena-ytelsestype',
        kolonne: Kolonne.YTELSE_ARENA_YTELSESTYPE_AAP,
        tittel: 'Type AAP-periode (Arena)',
        beskrivelse: 'Type AAP-periode (Arena)',
        sorteringsfelt: Sorteringsfelt.AAP_ARENA_TYPE,
        celle: bruker => (
            <TekstDataCellType
                tekst={bruker.ytelser.ytelserArena.ytelse ? ytelsestypetekst(bruker.ytelser.ytelserArena.ytelse) : '–'}
            />
        )
    },
    {
        id: 'aap-arena-vurderingsfrist',
        kolonne: Kolonne.YTELSE_ARENA_VURDERINGSFRIST_AAP,
        tittel: 'Frist vurdering rett AAP (Arena)',
        beskrivelse: 'Omtrentlig frist for ny vurdering av AAP (Arena)',
        sorteringsfelt: Sorteringsfelt.AAP_ARENA_VURDERINGSFRIST,
        celle: bruker => <TekstDataCellType tekst={aapArenaVurderingsfrist(bruker) || '–'} />
    },
    {
        id: 'aap-arena-vedtaksperiode',
        kolonne: Kolonne.YTELSE_ARENA_VEDTAKSPERIODE_AAP,
        tittel: 'Gjenstående uker vedtak AAP (Arena)',
        beskrivelse: 'Gjenstående uker på gjeldende vedtak AAP (Arena)',
        sorteringsfelt: Sorteringsfelt.UTLOPSDATO_AAP_OG_TILTAKSPENGER_ARENA,
        justering: 'right',
        celle: bruker => (
            <UkeDataCellType ukerIgjen={ukerIgjenTilUtlopsdato(bruker.ytelser.ytelserArena.utlopsdato)} minVal={2} />
        )
    },
    {
        id: 'aap-arena-rettighetsperiode',
        kolonne: Kolonne.YTELSE_ARENA_RETTIGHETSPERIODE_AAP,
        tittel: 'Gjenstående uker rettighet AAP (Arena)',
        beskrivelse: 'Gjenstående uker av rettighetsperioden for AAP (Arena)',
        sorteringsfelt: filtervalg => {
            if (filtrertPaBeggeAapFilterArena(filtervalg)) {
                return Sorteringsfelt.AAP_RETTIGHETSPERIODE;
            }
            if (filtrertPaOrdinarAapFilterArena(filtervalg)) {
                return Sorteringsfelt.AAP_ARENA_MAXTID_UKE;
            }
            if (filtrertPaUnntakAapFilterArena(filtervalg)) {
                return Sorteringsfelt.AAP_ARENA_UNNTAK_UKER_IGJEN;
            }
            return undefined;
        },
        justering: 'right',
        celle: (bruker, {filtervalg}) => (
            <UkeDataCellType ukerIgjen={aapArenaRettighetsperiodeUker(bruker, filtervalg)} minVal={2} />
        )
    },
    {
        id: 'venter-pa-svar-fra-nav',
        kolonne: Kolonne.VENTER_SVAR_FRA_NAV_DATO,
        tittel: 'Dato på melding',
        sorteringsfelt: Sorteringsfelt.VENTER_PA_SVAR_FRA_NAV,
        celle: bruker => <DatoDataCellType dato={bruker.meldingerVenterPaSvar.datoMeldingVenterPaNav || null} />
    },
    {
        id: 'venter-pa-svar-fra-bruker',
        kolonne: Kolonne.VENTER_SVAR_FRA_BRUKER_DATO,
        tittel: 'Dato på melding',
        sorteringsfelt: Sorteringsfelt.VENTER_PA_SVAR_FRA_BRUKER,
        celle: bruker => <DatoDataCellType dato={bruker.meldingerVenterPaSvar.datoMeldingVenterPaBruker || null} />
    },
    {
        id: 'filterhendelse-lenke',
        kolonne: Kolonne.FILTERHENDELSE_LENKE,
        tittel: filtervalg =>
            harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING) ? 'Årsak til avslutning' : 'Hendelse',
        beskrivelse: filtervalg =>
            harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING)
                ? 'Lenke til å behandle årsak til avslutning'
                : 'Lenke til hendelsen',
        sorteringsfelt: filtervalg =>
            harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING)
                ? Sorteringsfelt.FILTERHENDELSE_BESKRIVELSE_ENUM
                : undefined,
        celle: (bruker, {enhetId}) => (
            <HendelseLenkeCelle
                bruker={bruker}
                enhetId={enhetId}
                lenke={bruker.hendelse?.lenke}
                lenketekst={bruker.hendelse?.beskrivelse}
                erAbsoluttLenke
            />
        )
    },
    {
        id: 'filterhendelse-dato-opprettet',
        kolonne: Kolonne.FILTERHENDELSE_DATO_OPPRETTET,
        tittel: filtervalg => {
            if (harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING)) return 'Dato for årsak';
            if (harFerdigfilter(filtervalg, CV_KAN_DELES_STILLING_FRA_NAV)) return 'Bruker svart ja til deling av CV';
            return 'Dato for hendelse';
        },
        beskrivelse: filtervalg => {
            if (harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING)) return 'Dato da årsaken oppsto';
            if (harFerdigfilter(filtervalg, CV_KAN_DELES_STILLING_FRA_NAV)) {
                return 'Dato da bruker svarte ja til deling av CV';
            }
            return 'Dato da hendelsen ble opprettet';
        },
        sorteringsfelt: Sorteringsfelt.FILTERHENDELSE_DATO_OPPRETTET,
        celle: bruker => <DatoDataCellType dato={bruker.hendelse?.dato || null} />
    },
    {
        id: 'filterhendelse-dato-frist',
        kolonne: Kolonne.FILTERHENDELSE_DATO_FRIST,
        tittel: filtervalg => {
            if (harFerdigfilter(filtervalg, CV_KAN_DELES_STILLING_FRA_NAV)) return 'Frist deling av CV';
            if (harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING)) return 'Automatisk avslutning';
            return null;
        },
        beskrivelse: filtervalg => {
            if (harFerdigfilter(filtervalg, CV_KAN_DELES_STILLING_FRA_NAV)) return 'Frist deling av CV';
            if (harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING)) {
                return 'Dato når arbeidsrettet oppfølging avsluttes automatisk';
            }
            return undefined;
        },
        sorteringsfelt: Sorteringsfelt.FILTERHENDELSE_DATO_FRIST,
        celle: bruker => <DatoDataCellType dato={bruker.hendelse?.datoFrist || null} />
    },
    {
        id: 'tiltakshendelse-lenke',
        kolonne: Kolonne.TILTAKSHENDELSE_LENKE,
        tittel: 'Hendelse på tiltak',
        beskrivelse: 'Lenke til hendelsen',
        sorteringsfelt: Sorteringsfelt.TILTAKSHENDELSE_TEKST,
        celle: (bruker, {enhetId}) => (
            <HendelseLenkeCelle
                bruker={bruker}
                enhetId={enhetId}
                lenke={bruker.tiltakshendelse?.lenke}
                lenketekst={bruker.tiltakshendelse?.tekst}
            />
        )
    },
    {
        id: 'tiltakshendelse-dato-opprettet',
        kolonne: Kolonne.TILTAKSHENDELSE_DATO_OPPRETTET,
        tittel: 'Dato for hendelse',
        beskrivelse: 'Dato da hendelsen ble opprettet',
        sorteringsfelt: Sorteringsfelt.TILTAKSHENDELSE_DATO_OPPRETTET,
        celle: bruker => <DatoDataCellType dato={bruker.tiltakshendelse?.opprettet || null} />
    },
    {
        id: 'utlopte-aktiviteter',
        kolonne: Kolonne.UTLOPTE_AKTIVITETER,
        tittel: 'Utløpsdato aktivitet',
        sorteringsfelt: Sorteringsfelt.UTLOPTE_AKTIVITETER,
        celle: bruker => <DatoDataCellType dato={bruker.aktiviteterAvtaltMedNav.nyesteUtlopteAktivitet || null} />
    },
    {
        id: 'avtalt-aktivitet-neste-utlopsdato',
        kolonne: Kolonne.AVTALT_AKTIVITET,
        tittel: 'Neste utløpsdato aktivitet',
        sorteringsfelt: Sorteringsfelt.I_AVTALT_AKTIVITET,
        celle: bruker => (
            <DatoDataCellType dato={bruker.aktiviteterAvtaltMedNav.nesteUtlopsdatoForAlleAktiviteter || null} />
        )
    },
    {
        id: 'mote-i-dag-klokkeslett',
        kolonne: Kolonne.MOTER_IDAG,
        tittel: 'Klokkeslett møte',
        beskrivelse: 'Tidspunktet møtet starter',
        sorteringsfelt: Sorteringsfelt.MOTER_MED_NAV_IDAG,
        celle: bruker => <TekstDataCellType tekst={bruker.moteMedNavIDag?.klokkeslett || '–'} />
    },
    {
        id: 'mote-i-dag-varighet',
        kolonne: Kolonne.MOTER_VARIGHET,
        tittel: 'Varighet møte',
        beskrivelse: 'Varighet på møtet',
        justering: 'right',
        celle: bruker => (
            <TekstDataCellType
                tekst={
                    bruker.moteMedNavIDag?.varighetMinutter
                        ? formaterVarighetSomTimerOgMinutt(bruker.moteMedNavIDag.varighetMinutter)
                        : '–'
                }
            />
        )
    },
    {
        id: 'mote-i-dag-avtalt',
        kolonne: Kolonne.MOTE_ER_AVTALT,
        tittel: 'Avtalt med Nav',
        beskrivelse: 'Møtestatus',
        sorteringsfelt: Sorteringsfelt.MOTESTATUS,
        celle: bruker => <TekstDataCellType tekst={bruker.moteMedNavIDag?.avtaltMedNav ? 'Avtalt med Nav' : '-'} />
    },
    {
        id: 'utkast-14a-vedtaksstatus',
        kolonne: Kolonne.VEDTAKSTATUS,
        tittel: 'Status oppfølgingsvedtak',
        beskrivelse: 'Status oppfølgingsvedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.UTKAST_14A_STATUS,
        celle: bruker => <TekstDataCellType tekst={bruker.vedtak14a.utkast14a?.status ?? '-'} />
    },
    {
        id: 'utkast-14a-vedtaksstatus-endret',
        kolonne: Kolonne.VEDTAKSTATUS_ENDRET,
        tittel: 'Dager siden statusendring',
        beskrivelse: 'Dager siden statusendring på utkast for oppfølgingsvedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.UTKAST_14A_STATUS_ENDRET,
        justering: 'right',
        celle: bruker => <TekstDataCellType tekst={bruker.vedtak14a.utkast14a?.dagerSidenStatusEndretSeg ?? '-'} />
    },
    {
        id: 'utkast-14a-ansvarlig-veileder',
        kolonne: Kolonne.ANSVARLIG_VEILEDER_FOR_VEDTAK,
        tittel: 'Ansvarlig for oppfølgingsvedtak',
        beskrivelse: 'Ansvarlig veileder for utkast til oppfølgingsvedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.UTKAST_14A_ANSVARLIG_VEILEDER,
        celle: bruker => <TekstDataCellType tekst={bruker.vedtak14a.utkast14a?.ansvarligVeileder ?? ' '} />
    },
    {
        id: 'aktivitet-neste-utlopsdato-valgt-aktivitet',
        kolonne: Kolonne.UTLOP_AKTIVITET,
        tittel: 'Neste utløpsdato valgt aktivitet',
        sorteringsfelt: Sorteringsfelt.VALGTE_AKTIVITETER,
        celle: bruker => (
            <DatoDataCellType dato={bruker.aktiviteterAvtaltMedNav.nesteUtlopsdatoForFiltrerteAktiviteter || null} />
        )
    },
    {
        id: 'avtalt-aktivitet-startdato',
        kolonne: Kolonne.START_DATO_AKTIVITET,
        tittel: 'Startdato aktivitet',
        sorteringsfelt: Sorteringsfelt.STARTDATO_FOR_AVTALT_AKTIVITET,
        celle: bruker => <DatoDataCellType dato={bruker.aktiviteterAvtaltMedNav.aktivitetStart || null} />
    },
    {
        id: 'avtalt-aktivitet-neste-startdato',
        kolonne: Kolonne.NESTE_START_DATO_AKTIVITET,
        tittel: 'Neste startdato aktivitet',
        sorteringsfelt: Sorteringsfelt.NESTE_STARTDATO_FOR_AVTALT_AKTIVITET,
        celle: bruker => <DatoDataCellType dato={bruker.aktiviteterAvtaltMedNav.nesteAktivitetStart || null} />
    },
    {
        id: 'avtalt-aktivitet-forrige-startdato',
        kolonne: Kolonne.FORRIGE_START_DATO_AKTIVITET,
        tittel: 'Passert startdato aktivitet',
        sorteringsfelt: Sorteringsfelt.FORRIGE_DATO_FOR_AVTALT_AKTIVITET,
        celle: bruker => <DatoDataCellType dato={bruker.aktiviteterAvtaltMedNav.forrigeAktivitetStart || null} />
    },
    {
        id: 'siste-endring',
        kolonne: Kolonne.SISTE_ENDRING,
        tittel: 'Siste endring',
        beskrivelse: 'Personens siste endring av aktiviteter/mål',
        celle: (bruker, {enhetId}) => <SisteEndringCelle bruker={bruker} enhetId={enhetId} />
    },
    {
        id: 'siste-endring-dato',
        kolonne: Kolonne.SISTE_ENDRING_DATO,
        tittel: 'Dato siste endring',
        beskrivelse: 'Dato personen sist gjorde endring i aktiviteter/mål',
        sorteringsfelt: Sorteringsfelt.SISTE_ENDRING_DATO,
        celle: bruker => <DatoDataCellType dato={bruker.sisteEndringAvBruker?.tidspunkt || null} />
    },
    {
        id: 'cv-svarfrist',
        kolonne: Kolonne.CV_SVARFRIST,
        tittel: 'Frist deling av CV',
        beskrivelse: 'Frist for at personen skal svare ja til deling av CV med arbeidsgiver',
        sorteringsfelt: Sorteringsfelt.CV_SVARFRIST,
        celle: bruker => (
            <TekstDataCellType tekst={formaterTilNorskDateString(bruker.nesteSvarfristCvStillingFraNav) || '-'} />
        )
    },
    {
        id: 'gjeldende-vedtak-14a-innsatsgruppe',
        kolonne: Kolonne.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE,
        tittel: 'Innsatsgruppe',
        beskrivelse: 'Innsatsgruppe for gjeldende vedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE,
        celle: bruker => (
            <TekstDataCellType
                tekst={
                    bruker.vedtak14a.gjeldendeVedtak14a?.innsatsgruppe
                        ? innsatsgruppeNavn[bruker.vedtak14a.gjeldendeVedtak14a.innsatsgruppe]
                        : '-'
                }
            />
        )
    },
    {
        id: 'gjeldende-vedtak-14a-hovedmal',
        kolonne: Kolonne.GJELDENDE_VEDTAK_14A_HOVEDMAL,
        tittel: 'Hovedmål',
        beskrivelse: 'Hovedmål for gjeldende vedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_HOVEDMAL,
        celle: bruker => (
            <TekstDataCellType
                tekst={
                    bruker.vedtak14a.gjeldendeVedtak14a?.hovedmal
                        ? HovedmalNavn[bruker.vedtak14a.gjeldendeVedtak14a.hovedmal]
                        : '-'
                }
            />
        )
    },
    {
        id: 'gjeldende-vedtak-14a-vedtaksdato',
        kolonne: Kolonne.GJELDENDE_VEDTAK_14A_VEDTAKSDATO,
        tittel: 'Vedtaksdato',
        beskrivelse: 'Vedtaksdato for gjeldende vedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_VEDTAKSDATO,
        celle: bruker => (
            <TekstDataCellType
                tekst={formaterTilNorskDateString(bruker.vedtak14a.gjeldendeVedtak14a?.fattetDato) || '-'}
            />
        )
    },
    {
        id: 'enslige-forsorgere-utlop-overgangsstonad',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_UTLOP_OVERGANGSSTONAD,
        tittel: 'Utløp overgangsstønad',
        beskrivelse: 'Utløpsdato for overgangsstønad',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_UTLOP_YTELSE,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.ensligeForsorgereOvergangsstonad?.utlopsDato || null} />
    },
    {
        id: 'enslige-forsorgere-vedtaksperiode',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_VEDTAKSPERIODE,
        tittel: 'Type vedtaksperiode overgangsstønad',
        beskrivelse: 'Type vedtaksperiode for overgangsstønad',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_VEDTAKSPERIODETYPE,
        celle: bruker => (
            <TekstDataCellType tekst={bruker.ytelser.ensligeForsorgereOvergangsstonad?.vedtaksPeriodetype ?? '-'} />
        )
    },
    {
        id: 'enslige-forsorgere-aktivitetsplikt',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_AKIVITETSPLIKT,
        tittel: 'Om aktivitetsplikt overgangsstønad',
        beskrivelse: 'Om bruker har aktivitetsplikt på overgangsstønad',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_AKTIVITETSPLIKT,
        celle: bruker => (
            <TekstDataCellType
                tekst={mapOmAktivitetsPlikt(bruker.ytelser.ensligeForsorgereOvergangsstonad?.harAktivitetsplikt)}
            />
        )
    },
    {
        id: 'enslige-forsorgere-om-barnet',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_OM_BARNET,
        tittel: 'Om barnet',
        beskrivelse: 'Dato når barnet er hhv. 6 mnd/1 år gammelt',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_OM_BARNET,
        celle: bruker => (
            <TekstDataCellType
                tekst={oppfolingsdatoEnsligeForsorgere(
                    bruker.ytelser.ensligeForsorgereOvergangsstonad?.yngsteBarnsFodselsdato
                )}
            />
        )
    },
    {
        id: 'barn-under-18-aar',
        kolonne: Kolonne.BARN_UNDER_18_AAR,
        tittel: 'Barn under 18 år',
        beskrivelse: 'Antall og alder på barn under 18 år',
        sorteringsfelt: Sorteringsfelt.BARN_UNDER_18_AR,
        justering: 'right',
        celle: bruker => <TekstDataCellType tekst={barnUnder18AarTekst(bruker.barnUnder18AarData)} />
    },
    {
        id: 'utdanning-og-situasjon-sist-endret',
        kolonne: Kolonne.UTDANNING_OG_SITUASJON_SIST_ENDRET,
        tittel: 'Dato sist endret',
        beskrivelse: 'Dato personen sist ga informasjon om situasjon eller utdanning',
        sorteringsfelt: Sorteringsfelt.UTDANNING_OG_SITUASJON_SIST_ENDRET,
        celle: bruker => (
            <DatoDataCellType dato={bruker.arbeidssoekerregisteret?.utdanningOgSituasjonSistEndret || null} />
        )
    },
    {
        id: 'huskelapp-kommentar',
        kolonne: Kolonne.HUSKELAPP_KOMMENTAR,
        tittel: 'Huskelapp',
        beskrivelse: 'Huskelapp',
        sorteringsfelt: Sorteringsfelt.HUSKELAPP_KOMMENTAR,
        celle: bruker => <TekstDataCellType tekst={huskelappForhandsvisning(bruker.huskelapp?.kommentar)} />
    },
    {
        id: 'huskelapp-frist',
        kolonne: Kolonne.HUSKELAPP_FRIST,
        tittel: 'Frist huskelapp',
        beskrivelse: 'Fristen som er satt på huskelappen',
        sorteringsfelt: Sorteringsfelt.HUSKELAPP_FRIST,
        celle: bruker => <DatoDataCellType dato={bruker.huskelapp?.frist || null} />
    },
    {
        id: 'huskelapp-sist-endret',
        kolonne: Kolonne.HUSKELAPP_SIST_ENDRET,
        tittel: 'Huskelapp sist endret',
        beskrivelse: 'Datoen huskelappen er opprettet eller sist endret',
        sorteringsfelt: Sorteringsfelt.HUSKELAPP_SIST_ENDRET,
        celle: bruker => <DatoDataCellType dato={bruker.huskelapp?.endretDato || null} />
    },
    {
        id: 'aap-kelvin-vedtak-tom',
        kolonne: Kolonne.AAP_KELVIN_TOM_VEDTAKSDATO,
        tittel: 'AAP-vedtak t.o.m. (Kelvin)',
        beskrivelse: 'AAP-vedtak til og med (Kelvin)',
        sorteringsfelt: Sorteringsfelt.AAP_KEVLIN_VEDTAK_TOM_DATO,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.aap?.vedtaksdatoTilOgMed || null} />
    },
    {
        id: 'aap-kelvin-maksdato',
        kolonne: Kolonne.AAP_KELVIN_MAKSDATO,
        tittel: 'Maksdato AAP (Kelvin)',
        beskrivelse: 'Maksdato er siste dag med mulig rett til AAP',
        sorteringsfelt: Sorteringsfelt.AAP_KELVIN_MAKSDATO,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.aap?.maksdato || null} />
    },
    {
        id: 'aap-kelvin-rettighet',
        kolonne: Kolonne.AAP_KELVIN_RETTIGHET,
        tittel: 'Rettighet AAP (Kelvin)',
        beskrivelse: 'Rettighet AAP (Kelvin)',
        sorteringsfelt: Sorteringsfelt.AAP_KELVIN_RETTIGHET,
        celle: bruker => <TekstDataCellType tekst={bruker.ytelser.aap?.rettighetstype ?? '-'} />
    },
    {
        id: 'tiltakspenger-vedtak-tom',
        kolonne: Kolonne.TILTAKSPENGER_VEDTAKSDATO_TOM,
        tittel: 'Vedtak t.o.m. (tiltakspenger)',
        beskrivelse: 'Tiltakspenger vedtak til og med (TPSAK)',
        sorteringsfelt: Sorteringsfelt.TILTAKSPENGER_VEDTAKSDATO_TOM,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.tiltakspenger?.vedtaksdatoTilOgMed || null} />
    },
    {
        id: 'tiltakspenger-rettighet',
        kolonne: Kolonne.TILTAKSPENGER_RETTIGHET,
        tittel: 'Rettighet (tiltakspenger)',
        beskrivelse: 'Rettighet tiltakspenger (TPSAK)',
        sorteringsfelt: Sorteringsfelt.TILTAKSPENGER_RETTIGHET,
        celle: bruker => <TekstDataCellType tekst={bruker.ytelser.tiltakspenger?.rettighet ?? '-'} />
    },
    {
        id: 'dagpenger-resterende-dager',
        kolonne: Kolonne.DAGPENGER_ANTALL_RESTERENDE_DAGER,
        tittel: 'Gjenstående dager dagpenger siste beregning (DPSAK)',
        beskrivelse: 'Gjenstående dager rettighet dagpenger v/siste beregning (DPSAK)',
        sorteringsfelt: Sorteringsfelt.DAGPENGER_ANTALL_RESTERENDE_DAGER,
        justering: 'right',
        celle: bruker => <TekstDataCellType tekst={bruker.ytelser.dagpenger?.resterendeDager ?? '-'} />
    },
    {
        id: 'dagpenger-rettighet',
        kolonne: Kolonne.DAGPENGER_RETTIGHETSTYPE,
        tittel: 'Rettighet dagpenger (DPSAK)',
        beskrivelse: 'Rettighet dagpenger (DPSAK)',
        sorteringsfelt: Sorteringsfelt.DAGPENGER_RETTIGHETSTYPE,
        celle: bruker => <TekstDataCellType tekst={bruker.ytelser.dagpenger?.rettighetstype ?? '-'} />
    },
    {
        id: 'dagpenger-stans',
        kolonne: Kolonne.DAGPENGER_STANS,
        tittel: 'Utløp dagpenger (DPSAK)',
        beskrivelse: 'Utløp dagpenger (DPSAK)',
        sorteringsfelt: Sorteringsfelt.DAGPENGER_STANS,
        celle: bruker =>
            bruker.ytelser.dagpenger !== null && !bruker.ytelser.dagpenger?.datoStans ? (
                <TekstDataCellType tekst="Løpende" />
            ) : (
                <DatoDataCellType dato={bruker.ytelser.dagpenger?.datoStans || null} />
            )
    },
    {
        id: 'ungdomsprogram-startdato',
        kolonne: Kolonne.UNGDOMSPROGRAM_STARTDATO,
        tittel: 'Ungdomsprog.-ytelse start',
        beskrivelse: 'Startdato ungdomsprogram-ytelse',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_STARTDATO,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.ungdomsprogram?.startdato || null} />
    },
    {
        id: 'ungdomsprogram-maksdato',
        kolonne: Kolonne.UNGDOMSPROGRAM_MAKSDATO,
        tittel: 'Ungdomsprog.-ytelse maksdato',
        beskrivelse: 'Maksdato ungdomsprogram-ytelse',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_MAKSDATO,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.ungdomsprogram?.maksdato || null} />
    },
    {
        id: 'ungdomsprogram-sluttdato',
        kolonne: Kolonne.UNGDOMSPROGRAM_SLUTTDATO,
        tittel: 'Ungdomsprog.-ytelse sluttdato',
        beskrivelse: 'Sluttdato ungdomsprogram-ytelse',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_SLUTTDATO,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.ungdomsprogram?.sluttdato || null} />
    },
    {
        id: 'ungdomsprogram-rettighet',
        kolonne: Kolonne.UNGDOMSPROGRAM_RETTIGHET,
        tittel: 'Rettighet',
        beskrivelse: 'Rettighet kan være Ordinær eller Unntak.',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_RETTIGHET,
        celle: bruker => <TekstDataCellType tekst={bruker.ytelser.ungdomsprogram?.rettighet ?? '-'} />
    },
    {
        id: 'uforetrygd-virkningsdato',
        kolonne: Kolonne.UFORETRYGD_VIRKNINGSDATO,
        tittel: 'Første virkningsdato uføretrygd',
        beskrivelse: 'Første virkningsdato uføretrygd',
        sorteringsfelt: Sorteringsfelt.UFORETRYGD_VIRKNINGSDATO,
        celle: bruker => <DatoDataCellType dato={bruker.ytelser.uforetrygd?.virkningsdato || null} />
    },
    {
        id: 'uforetrygd-uforegrad',
        kolonne: Kolonne.UFORETRYGD_UFOREGRAD,
        tittel: 'Uføregrad',
        beskrivelse: 'Uføregrad',
        sorteringsfelt: Sorteringsfelt.UFORETRYGD_UFOREGRAD,
        justering: 'right',
        celle: bruker => <TekstDataCellType tekst={bruker.ytelser.uforetrygd?.uforegrad ?? '-'} />
    },
    {
        id: 'sykmeldt-startdato',
        kolonne: Kolonne.SYKMELDT_STARTDATO,
        tittel: 'Første sykefraværsdato',
        beskrivelse: 'Første sykefraværsdato',
        sorteringsfelt: Sorteringsfelt.SYKMELDT_STARTDATO,
        celle: bruker => <DatoDataCellType dato={bruker.sykmeldt?.startdato || null} />
    },
    {
        id: 'sykmeldt-sluttdato',
        kolonne: Kolonne.SYKMELDT_SLUTTDATO,
        tittel: 'Sluttdato sykmelding',
        beskrivelse: 'Sluttdato sykmelding',
        sorteringsfelt: Sorteringsfelt.SYKMELDT_SLUTTDATO,
        celle: bruker => <DatoDataCellType dato={bruker.sykmeldt?.sluttdato || null} />
    },
    {
        id: 'sykmeldt-har-arbeidsgiver',
        kolonne: Kolonne.SYKMELDT_HAR_ARBEIDSGIVER,
        tittel: 'Sykmeldt har arbeidsgiver',
        beskrivelse: 'Sykmeldt har arbeidsgiver',
        sorteringsfelt: Sorteringsfelt.SYKMELDT_HAR_ARBEIDSGIVER,
        celle: bruker => <TekstDataCellType tekst={bruker.sykmeldt?.harArbeidsgiver ?? '-'} />
    },
    {
        id: 'arbeidssoekerperiode-startdato',
        kolonne: Kolonne.HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET,
        tittel: 'Startdato for arbeidssøkerperiode',
        beskrivelse: 'Startdato for arbeidssøkerperiode',
        sorteringsfelt: Sorteringsfelt.ARBEIDSSOEKERREGISTERET_PERIODE_STARTDATO,
        celle: bruker => (
            <DatoDataCellType dato={bruker.arbeidssoekerregisteret?.arbeidssoekerPeriodeStartdato || null} />
        )
    },
    {
        id: 'arbeidssoekerperiode-avsluttetdato',
        kolonne: Kolonne.HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET,
        tittel: 'Sist avsluttet arbeidssøkerperiode',
        beskrivelse: 'Sist avsluttet arbeidssøkerperiode i oppfølgingsperioden',
        sorteringsfelt: Sorteringsfelt.ARBEIDSSOEKERREGISTERET_PERIODE_AVSLUTTETDATO,
        celle: bruker => (
            <DatoDataCellType dato={bruker.arbeidssoekerregisteret?.arbeidssoekerPeriodeAvsluttetdato || null} />
        )
    }
];

export function hentSynligeKolonner(
    valgteKolonner: Kolonne[],
    filtervalg: FiltervalgModell,
    definisjoner: KolonneDefinisjon[] = kolonner
): SynligKolonne[] {
    return definisjoner.flatMap(definisjon => {
        if (definisjon.kolonne && !valgteKolonner.includes(definisjon.kolonne)) {
            return [];
        }

        const tittel = hentVerdi(definisjon.tittel, filtervalg);
        if (tittel === null) {
            return [];
        }

        return [
            {
                id: definisjon.id,
                justering: definisjon.justering ?? 'left',
                tittel,
                beskrivelse: definisjon.beskrivelse ? hentVerdi(definisjon.beskrivelse, filtervalg) : undefined,
                sorteringsfelt: definisjon.sorteringsfelt
                    ? hentVerdi(definisjon.sorteringsfelt, filtervalg)
                    : undefined,
                celle: definisjon.celle
            }
        ];
    });
}
