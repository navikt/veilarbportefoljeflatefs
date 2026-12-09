import {ComponentType, ReactNode} from 'react';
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
import {DataCellProps} from '../components/tabell/dataCells/DataCellProps';
import {NavnData} from '../components/tabell/dataCells/NavnData';
import {FnrData} from '../components/tabell/dataCells/FnrData';
import {FodelandData} from '../components/tabell/dataCells/FodelandData';
import {StatsborgerskapData} from '../components/tabell/dataCells/StatsborgerskapData';
import {StatsborgerskapGyldigFraData} from '../components/tabell/dataCells/StatsborgerskapGyldigFraData';
import {TolkebehovData} from '../components/tabell/dataCells/TolkebehovData';
import {TolkesprakData} from '../components/tabell/dataCells/TolkesprakData';
import {TolkebehovSistOppdatertData} from '../components/tabell/dataCells/TolkebehovSistOppdatertData';
import {GeografiskBostedData} from '../components/tabell/dataCells/GeografiskBostedData';
import {GeografiskBostedDetaljerData} from '../components/tabell/dataCells/GeografiskBostedDetaljerData';
import {GeografiskBostedSistOppdatertData} from '../components/tabell/dataCells/GeografiskBostedSistOppdatertData';
import {OppfolgingStartetData} from '../components/tabell/dataCells/OppfolgingStartetData';
import {TildeltTidspunktData} from '../components/tabell/dataCells/TildeltTidspunktData';
import {VeilederNavnData} from '../components/tabell/dataCells/enhetens-oversikt/veilederNavnData';
import {VeilederNavidentData} from '../components/tabell/dataCells/enhetens-oversikt/veilederNavidentData';
import {DagpengerArenaGjenstaendeUkerRettighetData} from '../components/tabell/dataCells/DagpengerArenaGjenstaendeUkerRettighetData';
import {TiltakspengerArenaGjenstaendeUkerVedtakData} from '../components/tabell/dataCells/TiltakspengerArenaGjenstaendeUkerVedtakData';
import {AapArenaYtelsestypeData} from '../components/tabell/dataCells/AapArenaYtelsestypeData';
import {AapArenaVurderingsfristData} from '../components/tabell/dataCells/AapArenaVurderingsfristData';
import {AapArenaVedtaksperiodeData} from '../components/tabell/dataCells/AapArenaVedtaksperiodeData';
import {AapArenaRettighetsperiodeData} from '../components/tabell/dataCells/AapArenaRettighetsperiodeData';
import {VenterPaSvarFraNavData} from '../components/tabell/dataCells/VenterPaSvarFraNavData';
import {VenterPaSvarFraBrukerData} from '../components/tabell/dataCells/VenterPaSvarFraBrukerData';
import {FilterhendelseLenkeData} from '../components/tabell/dataCells/FilterhendelseLenkeData';
import {FilterhendelseDatoOpprettetData} from '../components/tabell/dataCells/FilterhendelseDatoOpprettetData';
import {FilterhendelseDatoFristData} from '../components/tabell/dataCells/FilterhendelseDatoFristData';
import {TiltakshendelseLenkeData} from '../components/tabell/dataCells/TiltakshendelseLenkeData';
import {TiltakshendelseDatoOpprettetData} from '../components/tabell/dataCells/TiltakshendelseDatoOpprettetData';
import {UtlopteAktiviteterData} from '../components/tabell/dataCells/UtlopteAktiviteterData';
import {AvtaltAktivitetNesteUtlopsdatoData} from '../components/tabell/dataCells/AvtaltAktivitetNesteUtlopsdatoData';
import {MoteIDagKlokkeslettData} from '../components/tabell/dataCells/MoteIDagKlokkeslettData';
import {MoteIDagVarighetData} from '../components/tabell/dataCells/MoteIDagVarighetData';
import {MoteIDagAvtaltData} from '../components/tabell/dataCells/MoteIDagAvtaltData';
import {Utkast14aVedtaksstatusData} from '../components/tabell/dataCells/Utkast14aVedtaksstatusData';
import {Utkast14aVedtaksstatusEndretData} from '../components/tabell/dataCells/Utkast14aVedtaksstatusEndretData';
import {Utkast14aAnsvarligVeilederData} from '../components/tabell/dataCells/Utkast14aAnsvarligVeilederData';
import {AktivitetNesteUtlopsdatoValgtAktivitetData} from '../components/tabell/dataCells/AktivitetNesteUtlopsdatoValgtAktivitetData';
import {AvtaltAktivitetStartdatoAktivitetData} from '../components/tabell/dataCells/min-oversikt/AvtaltAktivitetStartdatoAktivitetData';
import {AvtaltAktivitetNesteStartdatoAktivitetData} from '../components/tabell/dataCells/min-oversikt/AvtaltAktivitetNesteStartdatoAktivitetData';
import {AvtaltAktivitetForrigeStartdatoAktivitetData} from '../components/tabell/dataCells/min-oversikt/AvtaltAktivitetForrigeStartdatoAktivitetData';
import {SisteEndringData} from '../components/tabell/dataCells/SisteEndringData';
import {SisteEndringDatoData} from '../components/tabell/dataCells/SisteEndringDatoData';
import {SvarfristCvData} from '../components/tabell/dataCells/SvarfristCvData';
import {GjeldendeVedtak14aInnsatsgruppeData} from '../components/tabell/dataCells/GjeldendeVedtak14aInnsatsgruppeData';
import {GjeldendeVedtak14aHovedmalData} from '../components/tabell/dataCells/GjeldendeVedtak14aHovedmalData';
import {GjeldendeVedtak14aVedtaksdatoData} from '../components/tabell/dataCells/GjeldendeVedtak14aVedtaksdatoData';
import {EnsligeForsorgereUtlopOvergangsstonadData} from '../components/tabell/dataCells/EnsligeForsorgereUtlopOvergangsstonadData';
import {EnsligeForsorgereVedtaksperiodeData} from '../components/tabell/dataCells/EnsligeForsorgereVedtaksperiodeData';
import {EnsligeForsorgereAktivitetspliktData} from '../components/tabell/dataCells/EnsligeForsorgereAktivitetspliktData';
import {EnsligeForsorgereOmBarnetData} from '../components/tabell/dataCells/EnsligeForsorgereOmBarnetData';
import {BarnUnder18AarData} from '../components/tabell/dataCells/BarnUnder18AarData';
import {UtdanningOgSituasjonSistEndretData} from '../components/tabell/dataCells/UtdanningOgSituasjonSistEndretData';
import {HuskelappKommentarData} from '../components/tabell/dataCells/min-oversikt/HuskelappKommentarData';
import {HuskelappFristData} from '../components/tabell/dataCells/min-oversikt/HuskelappFristData';
import {HuskelappSistEndretData} from '../components/tabell/dataCells/min-oversikt/HuskelappSistEndretData';
import {AapKelvinVedtakTilOgMedDatoData} from '../components/tabell/dataCells/AapKelvinVedtakTilOgMedDatoData';
import {AapKelvinMaksdatoData} from '../components/tabell/dataCells/AapKelvinMaksdatoData';
import {AapKelvinRettighetData} from '../components/tabell/dataCells/AapKelvinRettighetData';
import {TiltakspengerVedtakTilOgMedDatoData} from '../components/tabell/dataCells/TiltakspengerVedtakTilOgMedDatoData';
import {TiltakspengerRettighetData} from '../components/tabell/dataCells/TiltakspengerRettighetData';
import {DagpengerResterendeDagerData} from '../components/tabell/dataCells/DagpengerResterendeDagerData';
import {DagpengerRettighetData} from '../components/tabell/dataCells/DagpengerRettighetData';
import {DagpengerStansDatoData} from '../components/tabell/dataCells/DagpengerStansDatoData';
import {UngdomsprogramStartdatoData} from '../components/tabell/dataCells/UngdomsprogramStartdatoData';
import {UngdomsprogramMaksdatoData} from '../components/tabell/dataCells/UngdomsprogramMaksdatoData';
import {UngdomsprogramSluttdatoData} from '../components/tabell/dataCells/UngdomsprogramSluttdatoData';
import {UngdomsprogramRettighetData} from '../components/tabell/dataCells/UngdomsprogramRettighetData';
import {UforetrygdVirkningsdatoData} from '../components/tabell/dataCells/UforetrygdVirkningsdatoData';
import {UforetrygdUforegradData} from '../components/tabell/dataCells/UforetrygdUforegradData';
import {SykmeldtStartdatoData} from '../components/tabell/dataCells/SykmeldtStartdatoData';
import {SykmeldtSluttdatoData} from '../components/tabell/dataCells/SykmeldtSluttdatoData';
import {SykmeldtHarArbeidsgiverData} from '../components/tabell/dataCells/SykmeldtHarArbeidsgiverData';
import {ArbeidssoekerPeriodeStartdatoData} from '../components/tabell/dataCells/ArbeidssoekerPeriodeStartdatoData';
import {ArbeidssoekerPeriodeAvsluttetdatoData} from '../components/tabell/dataCells/ArbeidssoekerPeriodeAvsluttetdatoData';

export interface KolonneKontekst {
    filtervalg: FiltervalgModell;
    enhetId: string;
    valgteKolonner: Kolonne[];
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
    celle: (bruker: BrukerModell, kontekst: KolonneKontekst) => ReactNode;
}

export interface SynligKolonne {
    id: string;
    tittel: string;
    beskrivelse?: string;
    sorteringsfelt?: Sorteringsfelt;
    celle: KolonneDefinisjon['celle'];
}

function hentVerdi<T>(verdi: VerdiEllerFunksjon<T>, filtervalg: FiltervalgModell): T {
    return typeof verdi === 'function' ? (verdi as (filtervalg: FiltervalgModell) => T)(filtervalg) : verdi;
}

const enkelCelle = (Celle: ComponentType<DataCellProps>) =>
    function EnkelCelle(bruker: BrukerModell, {valgteKolonner}: KolonneKontekst) {
        return <Celle bruker={bruker} valgteKolonner={valgteKolonner} />;
    };

const harFerdigfilter = (filtervalg: FiltervalgModell, ferdigfilter: string) =>
    filtervalg[Filtervalg.ferdigfilterListe].includes(ferdigfilter);

/** Rekkefølgen her er rekkefølgen kolonnene vises i tabellen. */
export const kolonner: KolonneDefinisjon[] = [
    {
        id: 'navn',
        tittel: 'Etternavn, fornavn',
        beskrivelse: 'Etternavn, fornavn',
        sorteringsfelt: Sorteringsfelt.ETTERNAVN,
        celle: (bruker, {enhetId}) => <NavnData bruker={bruker} enhetId={enhetId} />
    },
    {
        id: 'fnr',
        tittel: 'Fødselsnr.',
        beskrivelse: 'Fødselsnummer',
        sorteringsfelt: Sorteringsfelt.FODSELSNUMMER,
        celle: bruker => <FnrData bruker={bruker} />
    },
    {
        id: 'fodeland',
        kolonne: Kolonne.FODELAND,
        tittel: 'Fødeland',
        beskrivelse: 'Landet personen er født i',
        sorteringsfelt: Sorteringsfelt.FODELAND,
        celle: enkelCelle(FodelandData)
    },
    {
        id: 'statsborgerskap',
        kolonne: Kolonne.STATSBORGERSKAP,
        tittel: 'Statsborgerskap',
        beskrivelse: 'Statsborgerskap personen har',
        sorteringsfelt: Sorteringsfelt.STATSBORGERSKAP,
        celle: enkelCelle(StatsborgerskapData)
    },
    {
        id: 'statsborgerskap-gyldig-fra',
        kolonne: Kolonne.STATSBORGERSKAP_GYLDIG_FRA,
        tittel: 'Gyldig fra',
        beskrivelse: 'Dato statsborgerskapet er gyldig fra',
        sorteringsfelt: Sorteringsfelt.STATSBORGERSKAP_GYLDIG_FRA,
        celle: enkelCelle(StatsborgerskapGyldigFraData)
    },
    {
        id: 'tolkebehov',
        kolonne: Kolonne.TOLKEBEHOV,
        tittel: 'Tolkebehov',
        beskrivelse: 'Hvilke tolkebehov personen har',
        celle: (bruker, {valgteKolonner, filtervalg}) => (
            <TolkebehovData bruker={bruker} valgteKolonner={valgteKolonner} filtervalg={filtervalg} />
        )
    },
    {
        id: 'tolkesprak',
        kolonne: Kolonne.TOLKESPRAK,
        tittel: 'Tolkespråk',
        beskrivelse: 'Hvilket språk tolken må kunne',
        sorteringsfelt: Sorteringsfelt.TOLKESPRAK,
        celle: (bruker, {valgteKolonner, filtervalg}) => (
            <TolkesprakData bruker={bruker} valgteKolonner={valgteKolonner} filtervalg={filtervalg} />
        )
    },
    {
        id: 'tolkebehov-sist-oppdatert',
        kolonne: Kolonne.TOLKEBEHOV_SIST_OPPDATERT,
        tittel: 'Tolkebehov oppdatert',
        beskrivelse: 'Dato for siste oppdatering av tolkebehov',
        sorteringsfelt: Sorteringsfelt.TOLKEBEHOV_SIST_OPPDATERT,
        celle: enkelCelle(TolkebehovSistOppdatertData)
    },
    {
        id: 'bosted-kommune',
        kolonne: Kolonne.BOSTED_KOMMUNE,
        tittel: 'Bosted',
        beskrivelse: 'Kommunen personen bor i',
        sorteringsfelt: Sorteringsfelt.BOSTED_KOMMUNE,
        celle: enkelCelle(GeografiskBostedData)
    },
    {
        id: 'bosted-bydel',
        kolonne: Kolonne.BOSTED_BYDEL,
        tittel: 'Bosted detaljer',
        beskrivelse: 'Bydelen personen bor i (om det finnes en)',
        sorteringsfelt: Sorteringsfelt.BOSTED_BYDEL,
        celle: enkelCelle(GeografiskBostedDetaljerData)
    },
    {
        id: 'bosted-sist-oppdatert',
        kolonne: Kolonne.BOSTED_SIST_OPPDATERT,
        tittel: 'Bosted oppdatert',
        beskrivelse: 'Dato for siste oppdatering av bosted',
        sorteringsfelt: Sorteringsfelt.BOSTED_SIST_OPPDATERT,
        celle: enkelCelle(GeografiskBostedSistOppdatertData)
    },
    {
        id: 'oppfolging-startet',
        kolonne: Kolonne.OPPFOLGING_STARTET,
        tittel: 'Oppfølging startet',
        beskrivelse: 'Startdato for pågående oppfølgingsperiode',
        sorteringsfelt: Sorteringsfelt.OPPFOLGING_STARTET,
        celle: enkelCelle(OppfolgingStartetData)
    },
    {
        id: 'tildelt-tidspunkt',
        kolonne: Kolonne.TILDELT_TIDSPUNKT,
        tittel: 'Tildelingsdato',
        beskrivelse: 'Datoen da brukeren ble tildelt veileder',
        sorteringsfelt: Sorteringsfelt.TILDELT_TIDSPUNKT,
        celle: enkelCelle(TildeltTidspunktData)
    },
    {
        id: 'veileder',
        kolonne: Kolonne.VEILEDER,
        tittel: 'Veileder',
        celle: enkelCelle(VeilederNavnData)
    },
    {
        id: 'navident',
        kolonne: Kolonne.NAVIDENT,
        tittel: 'Nav-ident',
        beskrivelse: 'Nav-ident på tildelt veileder',
        sorteringsfelt: Sorteringsfelt.NAVIDENT,
        celle: enkelCelle(VeilederNavidentData)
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
        celle: (bruker, {valgteKolonner, filtervalg}) => (
            <DagpengerArenaGjenstaendeUkerRettighetData
                bruker={bruker}
                valgteKolonner={valgteKolonner}
                filtervalg={filtervalg}
            />
        )
    },
    {
        id: 'tiltakspenger-arena-gjenstaende-uker-vedtak',
        kolonne: Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_VEDTAK_TILTAKSPENGER,
        tittel: 'Gjenstående uker vedtak tiltakspenger',
        beskrivelse: 'Gjenstående uker på gjeldende vedtak tiltakspenger (Arena)',
        sorteringsfelt: Sorteringsfelt.UTLOPSDATO_AAP_OG_TILTAKSPENGER_ARENA,
        celle: enkelCelle(TiltakspengerArenaGjenstaendeUkerVedtakData)
    },
    {
        id: 'aap-arena-ytelsestype',
        kolonne: Kolonne.YTELSE_ARENA_YTELSESTYPE_AAP,
        tittel: 'Type AAP-periode (Arena)',
        beskrivelse: 'Type AAP-periode (Arena)',
        sorteringsfelt: Sorteringsfelt.AAP_ARENA_TYPE,
        celle: enkelCelle(AapArenaYtelsestypeData)
    },
    {
        id: 'aap-arena-vurderingsfrist',
        kolonne: Kolonne.YTELSE_ARENA_VURDERINGSFRIST_AAP,
        tittel: 'Frist vurdering rett AAP (Arena)',
        beskrivelse: 'Omtrentlig frist for ny vurdering av AAP (Arena)',
        sorteringsfelt: Sorteringsfelt.AAP_ARENA_VURDERINGSFRIST,
        celle: enkelCelle(AapArenaVurderingsfristData)
    },
    {
        id: 'aap-arena-vedtaksperiode',
        kolonne: Kolonne.YTELSE_ARENA_VEDTAKSPERIODE_AAP,
        tittel: 'Gjenstående uker vedtak AAP (Arena)',
        beskrivelse: 'Gjenstående uker på gjeldende vedtak AAP (Arena)',
        sorteringsfelt: Sorteringsfelt.UTLOPSDATO_AAP_OG_TILTAKSPENGER_ARENA,
        celle: enkelCelle(AapArenaVedtaksperiodeData)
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
        celle: (bruker, {valgteKolonner, filtervalg}) => (
            <AapArenaRettighetsperiodeData bruker={bruker} valgteKolonner={valgteKolonner} filtervalg={filtervalg} />
        )
    },
    {
        id: 'venter-pa-svar-fra-nav',
        kolonne: Kolonne.VENTER_SVAR_FRA_NAV_DATO,
        tittel: 'Dato på melding',
        sorteringsfelt: Sorteringsfelt.VENTER_PA_SVAR_FRA_NAV,
        celle: enkelCelle(VenterPaSvarFraNavData)
    },
    {
        id: 'venter-pa-svar-fra-bruker',
        kolonne: Kolonne.VENTER_SVAR_FRA_BRUKER_DATO,
        tittel: 'Dato på melding',
        sorteringsfelt: Sorteringsfelt.VENTER_PA_SVAR_FRA_BRUKER,
        celle: enkelCelle(VenterPaSvarFraBrukerData)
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
        celle: (bruker, {valgteKolonner, enhetId}) => (
            <FilterhendelseLenkeData bruker={bruker} valgteKolonner={valgteKolonner} enhetId={enhetId} />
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
        celle: enkelCelle(FilterhendelseDatoOpprettetData)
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
        celle: enkelCelle(FilterhendelseDatoFristData)
    },
    {
        id: 'tiltakshendelse-lenke',
        kolonne: Kolonne.TILTAKSHENDELSE_LENKE,
        tittel: 'Hendelse på tiltak',
        beskrivelse: 'Lenke til hendelsen',
        sorteringsfelt: Sorteringsfelt.TILTAKSHENDELSE_TEKST,
        celle: (bruker, {valgteKolonner, enhetId}) => (
            <TiltakshendelseLenkeData bruker={bruker} valgteKolonner={valgteKolonner} enhetId={enhetId} />
        )
    },
    {
        id: 'tiltakshendelse-dato-opprettet',
        kolonne: Kolonne.TILTAKSHENDELSE_DATO_OPPRETTET,
        tittel: 'Dato for hendelse',
        beskrivelse: 'Dato da hendelsen ble opprettet',
        sorteringsfelt: Sorteringsfelt.TILTAKSHENDELSE_DATO_OPPRETTET,
        celle: enkelCelle(TiltakshendelseDatoOpprettetData)
    },
    {
        id: 'utlopte-aktiviteter',
        kolonne: Kolonne.UTLOPTE_AKTIVITETER,
        tittel: 'Utløpsdato aktivitet',
        sorteringsfelt: Sorteringsfelt.UTLOPTE_AKTIVITETER,
        celle: enkelCelle(UtlopteAktiviteterData)
    },
    {
        id: 'avtalt-aktivitet-neste-utlopsdato',
        kolonne: Kolonne.AVTALT_AKTIVITET,
        tittel: 'Neste utløpsdato aktivitet',
        sorteringsfelt: Sorteringsfelt.I_AVTALT_AKTIVITET,
        celle: enkelCelle(AvtaltAktivitetNesteUtlopsdatoData)
    },
    {
        id: 'mote-i-dag-klokkeslett',
        kolonne: Kolonne.MOTER_IDAG,
        tittel: 'Klokkeslett møte',
        beskrivelse: 'Tidspunktet møtet starter',
        sorteringsfelt: Sorteringsfelt.MOTER_MED_NAV_IDAG,
        celle: enkelCelle(MoteIDagKlokkeslettData)
    },
    {
        id: 'mote-i-dag-varighet',
        kolonne: Kolonne.MOTER_VARIGHET,
        tittel: 'Varighet møte',
        beskrivelse: 'Varighet på møtet',
        celle: enkelCelle(MoteIDagVarighetData)
    },
    {
        id: 'mote-i-dag-avtalt',
        kolonne: Kolonne.MOTE_ER_AVTALT,
        tittel: 'Avtalt med Nav',
        beskrivelse: 'Møtestatus',
        sorteringsfelt: Sorteringsfelt.MOTESTATUS,
        celle: enkelCelle(MoteIDagAvtaltData)
    },
    {
        id: 'utkast-14a-vedtaksstatus',
        kolonne: Kolonne.VEDTAKSTATUS,
        tittel: 'Status oppfølgingsvedtak',
        beskrivelse: 'Status oppfølgingsvedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.UTKAST_14A_STATUS,
        celle: enkelCelle(Utkast14aVedtaksstatusData)
    },
    {
        id: 'utkast-14a-vedtaksstatus-endret',
        kolonne: Kolonne.VEDTAKSTATUS_ENDRET,
        tittel: 'Dager siden statusendring',
        beskrivelse: 'Dager siden statusendring på utkast for oppfølgingsvedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.UTKAST_14A_STATUS_ENDRET,
        celle: enkelCelle(Utkast14aVedtaksstatusEndretData)
    },
    {
        id: 'utkast-14a-ansvarlig-veileder',
        kolonne: Kolonne.ANSVARLIG_VEILEDER_FOR_VEDTAK,
        tittel: 'Ansvarlig for oppfølgingsvedtak',
        beskrivelse: 'Ansvarlig veileder for utkast til oppfølgingsvedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.UTKAST_14A_ANSVARLIG_VEILEDER,
        celle: enkelCelle(Utkast14aAnsvarligVeilederData)
    },
    {
        id: 'aktivitet-neste-utlopsdato-valgt-aktivitet',
        kolonne: Kolonne.UTLOP_AKTIVITET,
        tittel: 'Neste utløpsdato valgt aktivitet',
        sorteringsfelt: Sorteringsfelt.VALGTE_AKTIVITETER,
        celle: enkelCelle(AktivitetNesteUtlopsdatoValgtAktivitetData)
    },
    {
        id: 'avtalt-aktivitet-startdato',
        kolonne: Kolonne.START_DATO_AKTIVITET,
        tittel: 'Startdato aktivitet',
        sorteringsfelt: Sorteringsfelt.STARTDATO_FOR_AVTALT_AKTIVITET,
        celle: enkelCelle(AvtaltAktivitetStartdatoAktivitetData)
    },
    {
        id: 'avtalt-aktivitet-neste-startdato',
        kolonne: Kolonne.NESTE_START_DATO_AKTIVITET,
        tittel: 'Neste startdato aktivitet',
        sorteringsfelt: Sorteringsfelt.NESTE_STARTDATO_FOR_AVTALT_AKTIVITET,
        celle: enkelCelle(AvtaltAktivitetNesteStartdatoAktivitetData)
    },
    {
        id: 'avtalt-aktivitet-forrige-startdato',
        kolonne: Kolonne.FORRIGE_START_DATO_AKTIVITET,
        tittel: 'Passert startdato aktivitet',
        sorteringsfelt: Sorteringsfelt.FORRIGE_DATO_FOR_AVTALT_AKTIVITET,
        celle: enkelCelle(AvtaltAktivitetForrigeStartdatoAktivitetData)
    },
    {
        id: 'siste-endring',
        kolonne: Kolonne.SISTE_ENDRING,
        tittel: 'Siste endring',
        beskrivelse: 'Personens siste endring av aktiviteter/mål',
        celle: (bruker, {valgteKolonner, enhetId}) => (
            <SisteEndringData bruker={bruker} valgteKolonner={valgteKolonner} enhetId={enhetId} />
        )
    },
    {
        id: 'siste-endring-dato',
        kolonne: Kolonne.SISTE_ENDRING_DATO,
        tittel: 'Dato siste endring',
        beskrivelse: 'Dato personen sist gjorde endring i aktiviteter/mål',
        sorteringsfelt: Sorteringsfelt.SISTE_ENDRING_DATO,
        celle: enkelCelle(SisteEndringDatoData)
    },
    {
        id: 'cv-svarfrist',
        kolonne: Kolonne.CV_SVARFRIST,
        tittel: 'Frist deling av CV',
        beskrivelse: 'Frist for at personen skal svare ja til deling av CV med arbeidsgiver',
        sorteringsfelt: Sorteringsfelt.CV_SVARFRIST,
        celle: enkelCelle(SvarfristCvData)
    },
    {
        id: 'gjeldende-vedtak-14a-innsatsgruppe',
        kolonne: Kolonne.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE,
        tittel: 'Innsatsgruppe',
        beskrivelse: 'Innsatsgruppe for gjeldende vedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE,
        celle: enkelCelle(GjeldendeVedtak14aInnsatsgruppeData)
    },
    {
        id: 'gjeldende-vedtak-14a-hovedmal',
        kolonne: Kolonne.GJELDENDE_VEDTAK_14A_HOVEDMAL,
        tittel: 'Hovedmål',
        beskrivelse: 'Hovedmål for gjeldende vedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_HOVEDMAL,
        celle: enkelCelle(GjeldendeVedtak14aHovedmalData)
    },
    {
        id: 'gjeldende-vedtak-14a-vedtaksdato',
        kolonne: Kolonne.GJELDENDE_VEDTAK_14A_VEDTAKSDATO,
        tittel: 'Vedtaksdato',
        beskrivelse: 'Vedtaksdato for gjeldende vedtak § 14 a',
        sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_VEDTAKSDATO,
        celle: enkelCelle(GjeldendeVedtak14aVedtaksdatoData)
    },
    {
        id: 'enslige-forsorgere-utlop-overgangsstonad',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_UTLOP_OVERGANGSSTONAD,
        tittel: 'Utløp overgangsstønad',
        beskrivelse: 'Utløpsdato for overgangsstønad',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_UTLOP_YTELSE,
        celle: enkelCelle(EnsligeForsorgereUtlopOvergangsstonadData)
    },
    {
        id: 'enslige-forsorgere-vedtaksperiode',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_VEDTAKSPERIODE,
        tittel: 'Type vedtaksperiode overgangsstønad',
        beskrivelse: 'Type vedtaksperiode for overgangsstønad',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_VEDTAKSPERIODETYPE,
        celle: enkelCelle(EnsligeForsorgereVedtaksperiodeData)
    },
    {
        id: 'enslige-forsorgere-aktivitetsplikt',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_AKIVITETSPLIKT,
        tittel: 'Om aktivitetsplikt overgangsstønad',
        beskrivelse: 'Om bruker har aktivitetsplikt på overgangsstønad',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_AKTIVITETSPLIKT,
        celle: enkelCelle(EnsligeForsorgereAktivitetspliktData)
    },
    {
        id: 'enslige-forsorgere-om-barnet',
        kolonne: Kolonne.ENSLIGE_FORSORGERE_OM_BARNET,
        tittel: 'Om barnet',
        beskrivelse: 'Dato når barnet er hhv. 6 mnd/1 år gammelt',
        sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_OM_BARNET,
        celle: enkelCelle(EnsligeForsorgereOmBarnetData)
    },
    {
        id: 'barn-under-18-aar',
        kolonne: Kolonne.BARN_UNDER_18_AAR,
        tittel: 'Barn under 18 år',
        beskrivelse: 'Antall og alder på barn under 18 år',
        sorteringsfelt: Sorteringsfelt.BARN_UNDER_18_AR,
        celle: enkelCelle(BarnUnder18AarData)
    },
    {
        id: 'utdanning-og-situasjon-sist-endret',
        kolonne: Kolonne.UTDANNING_OG_SITUASJON_SIST_ENDRET,
        tittel: 'Dato sist endret',
        beskrivelse: 'Dato personen sist ga informasjon om situasjon eller utdanning',
        sorteringsfelt: Sorteringsfelt.UTDANNING_OG_SITUASJON_SIST_ENDRET,
        celle: enkelCelle(UtdanningOgSituasjonSistEndretData)
    },
    {
        id: 'huskelapp-kommentar',
        kolonne: Kolonne.HUSKELAPP_KOMMENTAR,
        tittel: 'Huskelapp',
        beskrivelse: 'Huskelapp',
        sorteringsfelt: Sorteringsfelt.HUSKELAPP_KOMMENTAR,
        celle: enkelCelle(HuskelappKommentarData)
    },
    {
        id: 'huskelapp-frist',
        kolonne: Kolonne.HUSKELAPP_FRIST,
        tittel: 'Frist huskelapp',
        beskrivelse: 'Fristen som er satt på huskelappen',
        sorteringsfelt: Sorteringsfelt.HUSKELAPP_FRIST,
        celle: enkelCelle(HuskelappFristData)
    },
    {
        id: 'huskelapp-sist-endret',
        kolonne: Kolonne.HUSKELAPP_SIST_ENDRET,
        tittel: 'Huskelapp sist endret',
        beskrivelse: 'Datoen huskelappen er opprettet eller sist endret',
        sorteringsfelt: Sorteringsfelt.HUSKELAPP_SIST_ENDRET,
        celle: enkelCelle(HuskelappSistEndretData)
    },
    {
        id: 'aap-kelvin-vedtak-tom',
        kolonne: Kolonne.AAP_KELVIN_TOM_VEDTAKSDATO,
        tittel: 'AAP-vedtak t.o.m. (Kelvin)',
        beskrivelse: 'AAP-vedtak til og med (Kelvin)',
        sorteringsfelt: Sorteringsfelt.AAP_KEVLIN_VEDTAK_TOM_DATO,
        celle: enkelCelle(AapKelvinVedtakTilOgMedDatoData)
    },
    {
        id: 'aap-kelvin-maksdato',
        kolonne: Kolonne.AAP_KELVIN_MAKSDATO,
        tittel: 'Maksdato AAP (Kelvin)',
        beskrivelse: 'Maksdato er siste dag med mulig rett til AAP',
        sorteringsfelt: Sorteringsfelt.AAP_KELVIN_MAKSDATO,
        celle: enkelCelle(AapKelvinMaksdatoData)
    },
    {
        id: 'aap-kelvin-rettighet',
        kolonne: Kolonne.AAP_KELVIN_RETTIGHET,
        tittel: 'Rettighet AAP (Kelvin)',
        beskrivelse: 'Rettighet AAP (Kelvin)',
        sorteringsfelt: Sorteringsfelt.AAP_KELVIN_RETTIGHET,
        celle: enkelCelle(AapKelvinRettighetData)
    },
    {
        id: 'tiltakspenger-vedtak-tom',
        kolonne: Kolonne.TILTAKSPENGER_VEDTAKSDATO_TOM,
        tittel: 'Vedtak t.o.m. (tiltakspenger)',
        beskrivelse: 'Tiltakspenger vedtak til og med (TPSAK)',
        sorteringsfelt: Sorteringsfelt.TILTAKSPENGER_VEDTAKSDATO_TOM,
        celle: enkelCelle(TiltakspengerVedtakTilOgMedDatoData)
    },
    {
        id: 'tiltakspenger-rettighet',
        kolonne: Kolonne.TILTAKSPENGER_RETTIGHET,
        tittel: 'Rettighet (tiltakspenger)',
        beskrivelse: 'Rettighet tiltakspenger (TPSAK)',
        sorteringsfelt: Sorteringsfelt.TILTAKSPENGER_RETTIGHET,
        celle: enkelCelle(TiltakspengerRettighetData)
    },
    {
        id: 'dagpenger-resterende-dager',
        kolonne: Kolonne.DAGPENGER_ANTALL_RESTERENDE_DAGER,
        tittel: 'Gjenstående dager dagpenger siste beregning (DPSAK)',
        beskrivelse: 'Gjenstående dager rettighet dagpenger v/siste beregning (DPSAK)',
        sorteringsfelt: Sorteringsfelt.DAGPENGER_ANTALL_RESTERENDE_DAGER,
        celle: enkelCelle(DagpengerResterendeDagerData)
    },
    {
        id: 'dagpenger-rettighet',
        kolonne: Kolonne.DAGPENGER_RETTIGHETSTYPE,
        tittel: 'Rettighet dagpenger (DPSAK)',
        beskrivelse: 'Rettighet dagpenger (DPSAK)',
        sorteringsfelt: Sorteringsfelt.DAGPENGER_RETTIGHETSTYPE,
        celle: enkelCelle(DagpengerRettighetData)
    },
    {
        id: 'dagpenger-stans',
        kolonne: Kolonne.DAGPENGER_STANS,
        tittel: 'Utløp dagpenger (DPSAK)',
        beskrivelse: 'Utløp dagpenger (DPSAK)',
        sorteringsfelt: Sorteringsfelt.DAGPENGER_STANS,
        celle: enkelCelle(DagpengerStansDatoData)
    },
    {
        id: 'ungdomsprogram-startdato',
        kolonne: Kolonne.UNGDOMSPROGRAM_STARTDATO,
        tittel: 'Ungdomsprog.-ytelse start',
        beskrivelse: 'Startdato ungdomsprogram-ytelse',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_STARTDATO,
        celle: enkelCelle(UngdomsprogramStartdatoData)
    },
    {
        id: 'ungdomsprogram-maksdato',
        kolonne: Kolonne.UNGDOMSPROGRAM_MAKSDATO,
        tittel: 'Ungdomsprog.-ytelse maksdato',
        beskrivelse: 'Maksdato ungdomsprogram-ytelse',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_MAKSDATO,
        celle: enkelCelle(UngdomsprogramMaksdatoData)
    },
    {
        id: 'ungdomsprogram-sluttdato',
        kolonne: Kolonne.UNGDOMSPROGRAM_SLUTTDATO,
        tittel: 'Ungdomsprog.-ytelse sluttdato',
        beskrivelse: 'Sluttdato ungdomsprogram-ytelse',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_SLUTTDATO,
        celle: enkelCelle(UngdomsprogramSluttdatoData)
    },
    {
        id: 'ungdomsprogram-rettighet',
        kolonne: Kolonne.UNGDOMSPROGRAM_RETTIGHET,
        tittel: 'Rettighet',
        beskrivelse: 'Rettighet kan være Ordinær eller Unntak.',
        sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_RETTIGHET,
        celle: enkelCelle(UngdomsprogramRettighetData)
    },
    {
        id: 'uforetrygd-virkningsdato',
        kolonne: Kolonne.UFORETRYGD_VIRKNINGSDATO,
        tittel: 'Første virkningsdato uføretrygd',
        beskrivelse: 'Første virkningsdato uføretrygd',
        sorteringsfelt: Sorteringsfelt.UFORETRYGD_VIRKNINGSDATO,
        celle: enkelCelle(UforetrygdVirkningsdatoData)
    },
    {
        id: 'uforetrygd-uforegrad',
        kolonne: Kolonne.UFORETRYGD_UFOREGRAD,
        tittel: 'Uføregrad',
        beskrivelse: 'Uføregrad',
        sorteringsfelt: Sorteringsfelt.UFORETRYGD_UFOREGRAD,
        celle: enkelCelle(UforetrygdUforegradData)
    },
    {
        id: 'sykmeldt-startdato',
        kolonne: Kolonne.SYKMELDT_STARTDATO,
        tittel: 'Første sykefraværsdato',
        beskrivelse: 'Første sykefraværsdato',
        sorteringsfelt: Sorteringsfelt.SYKMELDT_STARTDATO,
        celle: enkelCelle(SykmeldtStartdatoData)
    },
    {
        id: 'sykmeldt-sluttdato',
        kolonne: Kolonne.SYKMELDT_SLUTTDATO,
        tittel: 'Sluttdato sykmelding',
        beskrivelse: 'Sluttdato sykmelding',
        sorteringsfelt: Sorteringsfelt.SYKMELDT_SLUTTDATO,
        celle: enkelCelle(SykmeldtSluttdatoData)
    },
    {
        id: 'sykmeldt-har-arbeidsgiver',
        kolonne: Kolonne.SYKMELDT_HAR_ARBEIDSGIVER,
        tittel: 'Sykmeldt har arbeidsgiver',
        beskrivelse: 'Sykmeldt har arbeidsgiver',
        sorteringsfelt: Sorteringsfelt.SYKMELDT_HAR_ARBEIDSGIVER,
        celle: enkelCelle(SykmeldtHarArbeidsgiverData)
    },
    {
        id: 'arbeidssoekerperiode-startdato',
        kolonne: Kolonne.HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET,
        tittel: 'Startdato for arbeidssøkerperiode',
        beskrivelse: 'Startdato for arbeidssøkerperiode',
        sorteringsfelt: Sorteringsfelt.ARBEIDSSOEKERREGISTERET_PERIODE_STARTDATO,
        celle: enkelCelle(ArbeidssoekerPeriodeStartdatoData)
    },
    {
        id: 'arbeidssoekerperiode-avsluttetdato',
        kolonne: Kolonne.HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET,
        tittel: 'Sist avsluttet arbeidssøkerperiode',
        beskrivelse: 'Sist avsluttet arbeidssøkerperiode i oppfølgingsperioden',
        sorteringsfelt: Sorteringsfelt.ARBEIDSSOEKERREGISTERET_PERIODE_AVSLUTTETDATO,
        celle: enkelCelle(ArbeidssoekerPeriodeAvsluttetdatoData)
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
