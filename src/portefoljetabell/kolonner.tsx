import {Button} from '@navikt/ds-react';
import {ChevronDownIcon, ChevronUpIcon} from '@navikt/aksel-icons';
import {DataGrid} from '@navikt/ds-react/PREVIEW/DataGrid';
import FargekategoriIkonTomtBokmerke from '../components/ikoner/fargekategorier/Fargekategoriikon_bokmerke.svg?react';
import HuskelappIkon from '../components/ikoner/huskelapp/Huskelappikon.svg?react';
import {Etiketter} from './data-celler/etiketter';
import {FargekategoriTabellradKnapp} from '../components/fargekategori/fargekategori-tabellrad-knapp';
import {HuskelappIkonInngang} from '../minoversikt/huskelapp/HuskelappIkonInngang';
import {Kolonne} from '../ducks/ui/valgte-kolonner';
import {Sorteringsfelt, Sorteringsrekkefolge} from '../typer/kolonnesortering';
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
import {DatoCelle, TekstCelle, UkeCelle} from './data-celler/generiskeCelletyper';
import {
    bostedBydelEllerUkjent,
    bostedKommuneUtlandEllerUkjent,
    capitalize,
    tolkBehovSpraak,
    ytelsestypetekst
} from '../utils/utils';
import {formaterVarighetSomTimerOgMinutt, oppfolgingStartetDato, ukerIgjenTilUtlopsdato} from '../utils/dato-utils';
import {mapOmAktivitetsPlikt, oppfolingsdatoEnsligeForsorgere} from '../utils/enslig-forsorger';
import {HovedmalNavn, innsatsgruppeNavn} from '../model-interfaces';
import {
    aapArenaRettighetsperiodeUker,
    aapArenaVurderingsfrist,
    barnUnder18AarTekst,
    dagpengerArenaUkerIgjen,
    huskelappForhandsvisning,
    tolkebehovTekst
} from './data-celler/dataCelleUtils';
import {
    FnrCelle,
    HendelseLenkeCelle,
    NavnCelle,
    SisteEndringCelle,
    VeilederNavnCelle
} from './data-celler/spesifikkeCelletyper';

export interface KolonneKontekst {
    filtervalg: FiltervalgModell;
    enhetId: string;
    valgteKolonner: Kolonne[];
    geografiskBosted: Map<string, string>;
    tolkbehovSpraak: Map<string, string>;
    veiledere: VeilederModell[];
    erMinOversikt: boolean;
    visFargekategori: boolean;
    forrigeBruker?: string | null;
}

export type PortefoljeKolonne = DataGrid.Columns<BrukerModell>[number] & {
    /** Kolonna vises når denne er valgt. Utelates for kolonner som alltid vises. */
    kolonne?: Kolonne;
    /** Kolonna skjules når denne er false. */
    vis?: boolean;
    beskrivelse?: string;
    sorteringsfelt?: Sorteringsfelt;
};

export function hentKolonner(kontekst: KolonneKontekst): PortefoljeKolonne[] {
    return lagKolonner(kontekst)
        .filter(
            kolonne => kolonne.vis !== false && (!kolonne.kolonne || kontekst.valgteKolonner.includes(kolonne.kolonne))
        )
        .map(kolonne => ({
            ...kolonne,
            isSortable: !!kolonne.sorteringsfelt,
            headerCell: kolonne.headerCell ?? (
                <span title={kolonne.beskrivelse} data-testid={`sorteringheader_${kolonne.id}`}>
                    {kolonne.header}
                </span>
            )
        }));
}

export function tilDataGridSortering(
    kolonner: PortefoljeKolonne[],
    sorteringsfelt: Sorteringsfelt | null | undefined,
    rekkefolge: Sorteringsrekkefolge | null | undefined
): DataGrid.Table.SortEntry[] {
    const kolonne = kolonner.find(k => k.sorteringsfelt && k.sorteringsfelt === sorteringsfelt);
    if (!kolonne || (rekkefolge !== Sorteringsrekkefolge.stigende && rekkefolge !== Sorteringsrekkefolge.synkende)) {
        return [];
    }
    return [{columnId: kolonne.id, direction: rekkefolge === Sorteringsrekkefolge.stigende ? 'asc' : 'desc'}];
}

const harFerdigfilter = (filtervalg: FiltervalgModell, ferdigfilter: string) =>
    filtervalg[Filtervalg.ferdigfilterListe].includes(ferdigfilter);

const IKONKOLONNE_BREDDE = {defaultValue: 64};
const STANDARD_BREDDE = {resizeMin: 60};
const NAVN_BREDDE = {resizeMin: 120};
const FNR_BREDDE = {resizeMin: 120};
const DATO_BREDDE = {resizeMin: 95};
const HUSKELAPP_BREDDE = {resizeMin: 80};
const ETIKETTER_BREDDE = {resizeMin: 80};

export const huskelappPanelKolonne = (
    apneHuskelapper: string[],
    settApneHuskelapper: (ider: string[]) => void
): PortefoljeKolonne => ({
    id: 'huskelapp-panel',
    header: 'Vis huskelapp',
    headerCell: <span className="aksel-sr-only">Vis huskelapp</span>,
    width: IKONKOLONNE_BREDDE,
    align: 'center',
    bodyCell: bruker => {
        if (!bruker.huskelapp) {
            return null;
        }
        const apen = apneHuskelapper.includes(bruker.guid);
        return (
            <span className="portefoljetabell__ikon">
                <Button
                    variant="tertiary"
                    data-color="neutral"
                    size="xsmall"
                    aria-expanded={apen}
                    aria-label={apen ? 'Skjul huskelapp' : 'Vis huskelapp'}
                    icon={apen ? <ChevronUpIcon aria-hidden /> : <ChevronDownIcon aria-hidden />}
                    onClick={() =>
                        settApneHuskelapper(
                            apen ? apneHuskelapper.filter(id => id !== bruker.guid) : [...apneHuskelapper, bruker.guid]
                        )
                    }
                />
            </span>
        );
    }
});

/** Rekkefølgen her er rekkefølgen kolonnene vises i tabellen. */
function lagKolonner({
    filtervalg,
    enhetId,
    geografiskBosted,
    tolkbehovSpraak,
    veiledere,
    erMinOversikt,
    visFargekategori,
    forrigeBruker
}: KolonneKontekst): PortefoljeKolonne[] {
    const erKandidatForUtmelding = harFerdigfilter(filtervalg, KANDIDAT_FOR_UTMELDING);
    const erCvKanDeles = harFerdigfilter(filtervalg, CV_KAN_DELES_STILLING_FRA_NAV);

    return [
        {
            id: 'fargekategori',
            vis: visFargekategori,
            header: 'Fargekategori',
            headerCell: (
                <span className="portefoljetabell__ikon" title="Fargekategori-sortering">
                    <FargekategoriIkonTomtBokmerke aria-hidden />
                </span>
            ),
            sorteringsfelt: Sorteringsfelt.FARGEKATEGORI,
            width: IKONKOLONNE_BREDDE,
            align: 'center',
            bodyCell: bruker =>
                bruker.fnr && (
                    <span className="portefoljetabell__ikon">
                        <FargekategoriTabellradKnapp bruker={bruker} readOnly={!erMinOversikt} />
                    </span>
                )
        },
        {
            id: 'huskelapp-ikon',
            vis: erMinOversikt,
            header: 'Huskelapp',
            headerCell: (
                <span className="portefoljetabell__ikon" title="Huskelapp-sortering">
                    <HuskelappIkon aria-hidden />
                </span>
            ),
            sorteringsfelt: Sorteringsfelt.HUSKELAPP,
            width: IKONKOLONNE_BREDDE,
            align: 'center',
            bodyCell: bruker =>
                bruker.fnr && (
                    <span className="portefoljetabell__ikon">
                        <HuskelappIkonInngang bruker={bruker} />
                    </span>
                )
        },
        {
            id: 'navn',
            isRowHeader: true,
            header: 'Etternavn, fornavn',
            beskrivelse: 'Etternavn, fornavn',
            sorteringsfelt: Sorteringsfelt.ETTERNAVN,
            width: NAVN_BREDDE,
            bodyCell: bruker => <NavnCelle bruker={bruker} enhetId={enhetId} />
        },
        {
            id: 'fnr',
            header: 'Fødselsnr.',
            beskrivelse: 'Fødselsnummer',
            sorteringsfelt: Sorteringsfelt.FODSELSNUMMER,
            width: FNR_BREDDE,
            bodyCell: bruker => <FnrCelle bruker={bruker} />
        },
        {
            id: 'fodeland',
            kolonne: Kolonne.FODELAND,
            header: 'Fødeland',
            beskrivelse: 'Landet personen er født i',
            sorteringsfelt: Sorteringsfelt.FODELAND,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.foedeland ? capitalize(bruker.foedeland) : '-'} />
        },
        {
            id: 'statsborgerskap',
            kolonne: Kolonne.STATSBORGERSKAP,
            header: 'Statsborgerskap',
            beskrivelse: 'Statsborgerskap personen har',
            sorteringsfelt: Sorteringsfelt.STATSBORGERSKAP,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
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
            header: 'Gyldig fra',
            beskrivelse: 'Dato statsborgerskapet er gyldig fra',
            sorteringsfelt: Sorteringsfelt.STATSBORGERSKAP_GYLDIG_FRA,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.hovedStatsborgerskap?.gyldigFra} tomTekst="-" />
        },
        {
            id: 'tolkebehov',
            kolonne: Kolonne.TOLKEBEHOV,
            header: 'Tolkebehov',
            beskrivelse: 'Hvilke tolkebehov personen har',
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={tolkebehovTekst(filtervalg, bruker)} />
        },
        {
            id: 'tolkesprak',
            kolonne: Kolonne.TOLKESPRAK,
            header: 'Tolkespråk',
            beskrivelse: 'Hvilket språk tolken må kunne',
            sorteringsfelt: Sorteringsfelt.TOLKESPRAK,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={tolkBehovSpraak(filtervalg, bruker, tolkbehovSpraak)} />
        },
        {
            id: 'tolkebehov-sist-oppdatert',
            kolonne: Kolonne.TOLKEBEHOV_SIST_OPPDATERT,
            header: 'Tolkebehov oppdatert',
            beskrivelse: 'Dato for siste oppdatering av tolkebehov',
            sorteringsfelt: Sorteringsfelt.TOLKEBEHOV_SIST_OPPDATERT,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.tolkebehov.sistOppdatert} tomTekst="-" />
        },
        {
            id: 'bosted-kommune',
            kolonne: Kolonne.BOSTED_KOMMUNE,
            header: 'Bosted',
            beskrivelse: 'Kommunen personen bor i',
            sorteringsfelt: Sorteringsfelt.BOSTED_KOMMUNE,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bostedKommuneUtlandEllerUkjent(bruker, geografiskBosted)} />
        },
        {
            id: 'bosted-bydel',
            kolonne: Kolonne.BOSTED_BYDEL,
            header: 'Bosted detaljer',
            beskrivelse: 'Bydelen personen bor i (om det finnes en)',
            sorteringsfelt: Sorteringsfelt.BOSTED_BYDEL,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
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
            header: 'Bosted oppdatert',
            beskrivelse: 'Dato for siste oppdatering av bosted',
            sorteringsfelt: Sorteringsfelt.BOSTED_SIST_OPPDATERT,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.geografiskBosted.bostedSistOppdatert} tomTekst="-" />
        },
        {
            id: 'oppfolging-startet',
            kolonne: Kolonne.OPPFOLGING_STARTET,
            header: 'Oppfølging startet',
            beskrivelse: 'Startdato for pågående oppfølgingsperiode',
            sorteringsfelt: Sorteringsfelt.OPPFOLGING_STARTET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={oppfolgingStartetDato(bruker.oppfolgingStartdato)} />
        },
        {
            id: 'veileder',
            kolonne: Kolonne.VEILEDER,
            header: 'Veileder',
            width: STANDARD_BREDDE,
            bodyCell: bruker => <VeilederNavnCelle bruker={bruker} veiledere={veiledere} />
        },
        {
            id: 'navident',
            kolonne: Kolonne.NAVIDENT,
            header: 'Nav-ident',
            beskrivelse: 'Nav-ident på tildelt veileder',
            sorteringsfelt: Sorteringsfelt.NAVIDENT,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.veilederId} />
        },
        {
            id: 'tildelt-tidspunkt',
            kolonne: Kolonne.TILDELT_TIDSPUNKT,
            header: 'Tildelingsdato',
            beskrivelse: 'Datoen da brukeren ble tildelt veileder',
            sorteringsfelt: Sorteringsfelt.TILDELT_TIDSPUNKT,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.tildeltTidspunkt} />
        },
        {
            id: 'dagpenger-arena-gjenstaende-uker-rettighet',
            kolonne: Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_RETTIGHET_DAGPENGER,
            header: 'Gjenstående uker rettighet dagpenger (Arena)',
            beskrivelse: 'Gjenstående uker av rettighetsperioden for dagpenger (Arena)',
            sorteringsfelt: dagpengerArenaSorteringsfelt(filtervalg),
            width: STANDARD_BREDDE,
            bodyCell: bruker => <UkeCelle ukerIgjen={dagpengerArenaUkerIgjen(bruker, filtervalg)} minVal={2} />
        },
        {
            id: 'aap-arena-ytelsestype',
            kolonne: Kolonne.YTELSE_ARENA_YTELSESTYPE_AAP,
            header: 'Type AAP-periode (Arena)',
            beskrivelse: 'Type AAP-periode (Arena)',
            sorteringsfelt: Sorteringsfelt.AAP_ARENA_TYPE,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
                    tekst={
                        bruker.ytelser.ytelserArena.ytelse ? ytelsestypetekst(bruker.ytelser.ytelserArena.ytelse) : '–'
                    }
                />
            )
        },
        {
            id: 'aap-arena-vurderingsfrist',
            kolonne: Kolonne.YTELSE_ARENA_VURDERINGSFRIST_AAP,
            header: 'Frist vurdering rett AAP (Arena)',
            beskrivelse: 'Omtrentlig frist for ny vurdering av AAP (Arena)',
            sorteringsfelt: Sorteringsfelt.AAP_ARENA_VURDERINGSFRIST,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={aapArenaVurderingsfrist(bruker)} tomTekst="–" />
        },
        {
            id: 'aap-arena-vedtaksperiode',
            kolonne: Kolonne.YTELSE_ARENA_VEDTAKSPERIODE_AAP,
            header: 'Gjenstående uker vedtak AAP (Arena)',
            beskrivelse: 'Gjenstående uker på gjeldende vedtak AAP (Arena)',
            sorteringsfelt: Sorteringsfelt.UTLOPSDATO_AAP_ARENA,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <UkeCelle ukerIgjen={ukerIgjenTilUtlopsdato(bruker.ytelser.ytelserArena.utlopsdato)} minVal={2} />
            )
        },
        {
            id: 'aap-arena-rettighetsperiode',
            kolonne: Kolonne.YTELSE_ARENA_RETTIGHETSPERIODE_AAP,
            header: 'Gjenstående uker rettighet AAP (Arena)',
            beskrivelse: 'Gjenstående uker av rettighetsperioden for AAP (Arena)',
            sorteringsfelt: aapArenaRettighetsperiodeSorteringsfelt(filtervalg),
            width: STANDARD_BREDDE,
            bodyCell: bruker => <UkeCelle ukerIgjen={aapArenaRettighetsperiodeUker(bruker, filtervalg)} minVal={2} />
        },
        {
            id: 'venter-pa-svar-fra-nav',
            kolonne: Kolonne.VENTER_SVAR_FRA_NAV_DATO,
            header: 'Dato på melding',
            sorteringsfelt: Sorteringsfelt.VENTER_PA_SVAR_FRA_NAV,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.meldingerVenterPaSvar.datoMeldingVenterPaNav} />
        },
        {
            id: 'venter-pa-svar-fra-bruker',
            kolonne: Kolonne.VENTER_SVAR_FRA_BRUKER_DATO,
            header: 'Dato på melding',
            sorteringsfelt: Sorteringsfelt.VENTER_PA_SVAR_FRA_BRUKER,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.meldingerVenterPaSvar.datoMeldingVenterPaBruker} />
        },
        {
            id: 'filterhendelse-lenke',
            kolonne: Kolonne.FILTERHENDELSE_LENKE,
            header: erKandidatForUtmelding ? 'Årsak til avslutning' : 'Hendelse',
            beskrivelse: erKandidatForUtmelding ? 'Lenke til å behandle årsak til avslutning' : 'Lenke til hendelsen',
            sorteringsfelt: erKandidatForUtmelding ? Sorteringsfelt.FILTERHENDELSE_BESKRIVELSE_ENUM : undefined,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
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
            header: erKandidatForUtmelding
                ? 'Dato for årsak'
                : erCvKanDeles
                  ? 'Bruker svart ja til deling av CV'
                  : 'Dato for hendelse',
            beskrivelse: erKandidatForUtmelding
                ? 'Dato da årsaken oppsto'
                : erCvKanDeles
                  ? 'Dato da bruker svarte ja til deling av CV'
                  : 'Dato da hendelsen ble opprettet',
            sorteringsfelt: Sorteringsfelt.FILTERHENDELSE_DATO_OPPRETTET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.hendelse?.dato} />
        },
        {
            id: 'filterhendelse-dato-frist',
            kolonne: Kolonne.FILTERHENDELSE_DATO_FRIST,
            vis: erCvKanDeles || erKandidatForUtmelding,
            header: erCvKanDeles ? 'Frist deling av CV' : 'Automatisk avslutning',
            beskrivelse: erCvKanDeles ? 'Frist deling av CV' : 'Dato når arbeidsrettet oppfølging avsluttes automatisk',
            sorteringsfelt: Sorteringsfelt.FILTERHENDELSE_DATO_FRIST,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.hendelse?.datoFrist} />
        },
        {
            id: 'tiltakshendelse-lenke',
            kolonne: Kolonne.TILTAKSHENDELSE_LENKE,
            header: 'Hendelse på tiltak',
            beskrivelse: 'Lenke til hendelsen',
            sorteringsfelt: Sorteringsfelt.TILTAKSHENDELSE_TEKST,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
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
            header: 'Dato for hendelse',
            beskrivelse: 'Dato da hendelsen ble opprettet',
            sorteringsfelt: Sorteringsfelt.TILTAKSHENDELSE_DATO_OPPRETTET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.tiltakshendelse?.opprettet} />
        },
        {
            id: 'utlopte-aktiviteter',
            kolonne: Kolonne.UTLOPTE_AKTIVITETER,
            header: 'Utløpsdato aktivitet',
            sorteringsfelt: Sorteringsfelt.UTLOPTE_AKTIVITETER,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.aktiviteterAvtaltMedNav.nyesteUtlopteAktivitet} />
        },
        {
            id: 'avtalt-aktivitet-neste-utlopsdato',
            kolonne: Kolonne.AVTALT_AKTIVITET,
            header: 'Neste utløpsdato aktivitet',
            sorteringsfelt: Sorteringsfelt.I_AVTALT_AKTIVITET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.aktiviteterAvtaltMedNav.nesteUtlopsdatoForAlleAktiviteter} />
        },
        {
            id: 'mote-i-dag-klokkeslett',
            kolonne: Kolonne.MOTER_IDAG,
            header: 'Klokkeslett møte',
            beskrivelse: 'Tidspunktet møtet starter',
            sorteringsfelt: Sorteringsfelt.MOTER_MED_NAV_IDAG,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.moteMedNavIDag?.klokkeslett} tomTekst="–" />
        },
        {
            id: 'mote-i-dag-varighet',
            kolonne: Kolonne.MOTER_VARIGHET,
            header: 'Varighet møte',
            beskrivelse: 'Varighet på møtet',
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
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
            header: 'Avtalt med Nav',
            beskrivelse: 'Møtestatus',
            sorteringsfelt: Sorteringsfelt.MOTESTATUS,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.moteMedNavIDag?.avtaltMedNav ? 'Avtalt med Nav' : '-'} />
        },
        {
            id: 'utkast-14a-vedtaksstatus',
            kolonne: Kolonne.VEDTAKSTATUS,
            header: 'Status oppfølgingsvedtak',
            beskrivelse: 'Status oppfølgingsvedtak § 14 a',
            sorteringsfelt: Sorteringsfelt.UTKAST_14A_STATUS,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.vedtak14a.utkast14a?.status} tomTekst="-" />
        },
        {
            id: 'utkast-14a-vedtaksstatus-endret',
            kolonne: Kolonne.VEDTAKSTATUS_ENDRET,
            header: 'Dager siden statusendring',
            beskrivelse: 'Dager siden statusendring på utkast for oppfølgingsvedtak § 14 a',
            sorteringsfelt: Sorteringsfelt.UTKAST_14A_STATUS_ENDRET,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle tekst={bruker.vedtak14a.utkast14a?.dagerSidenStatusEndretSeg} tomTekst="-" />
            )
        },
        {
            id: 'utkast-14a-ansvarlig-veileder',
            kolonne: Kolonne.ANSVARLIG_VEILEDER_FOR_VEDTAK,
            header: 'Ansvarlig for oppfølgingsvedtak',
            beskrivelse: 'Ansvarlig veileder for utkast til oppfølgingsvedtak § 14 a',
            sorteringsfelt: Sorteringsfelt.UTKAST_14A_ANSVARLIG_VEILEDER,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.vedtak14a.utkast14a?.ansvarligVeileder} />
        },
        {
            id: 'aktivitet-neste-utlopsdato-valgt-aktivitet',
            kolonne: Kolonne.UTLOP_AKTIVITET,
            header: 'Neste utløpsdato valgt aktivitet',
            sorteringsfelt: Sorteringsfelt.VALGTE_AKTIVITETER,
            width: DATO_BREDDE,
            bodyCell: bruker => (
                <DatoCelle dato={bruker.aktiviteterAvtaltMedNav.nesteUtlopsdatoForFiltrerteAktiviteter} />
            )
        },
        {
            id: 'avtalt-aktivitet-startdato',
            kolonne: Kolonne.START_DATO_AKTIVITET,
            header: 'Startdato aktivitet',
            sorteringsfelt: Sorteringsfelt.STARTDATO_FOR_AVTALT_AKTIVITET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.aktiviteterAvtaltMedNav.aktivitetStart} />
        },
        {
            id: 'avtalt-aktivitet-neste-startdato',
            kolonne: Kolonne.NESTE_START_DATO_AKTIVITET,
            header: 'Neste startdato aktivitet',
            sorteringsfelt: Sorteringsfelt.NESTE_STARTDATO_FOR_AVTALT_AKTIVITET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.aktiviteterAvtaltMedNav.nesteAktivitetStart} />
        },
        {
            id: 'avtalt-aktivitet-forrige-startdato',
            kolonne: Kolonne.FORRIGE_START_DATO_AKTIVITET,
            header: 'Passert startdato aktivitet',
            sorteringsfelt: Sorteringsfelt.FORRIGE_DATO_FOR_AVTALT_AKTIVITET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.aktiviteterAvtaltMedNav.forrigeAktivitetStart} />
        },
        {
            id: 'siste-endring',
            kolonne: Kolonne.SISTE_ENDRING,
            header: 'Siste endring',
            beskrivelse: 'Personens siste endring av aktiviteter/mål',
            width: STANDARD_BREDDE,
            bodyCell: bruker => <SisteEndringCelle bruker={bruker} enhetId={enhetId} />
        },
        {
            id: 'siste-endring-dato',
            kolonne: Kolonne.SISTE_ENDRING_DATO,
            header: 'Dato siste endring',
            beskrivelse: 'Dato personen sist gjorde endring i aktiviteter/mål',
            sorteringsfelt: Sorteringsfelt.SISTE_ENDRING_DATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.sisteEndringAvBruker?.tidspunkt} />
        },
        {
            id: 'cv-svarfrist',
            kolonne: Kolonne.CV_SVARFRIST,
            header: 'Frist deling av CV',
            beskrivelse: 'Frist for at personen skal svare ja til deling av CV med arbeidsgiver',
            sorteringsfelt: Sorteringsfelt.CV_SVARFRIST,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.nesteSvarfristCvStillingFraNav} tomTekst="-" />
        },
        {
            id: 'gjeldende-vedtak-14a-innsatsgruppe',
            kolonne: Kolonne.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE,
            header: 'Innsatsgruppe',
            beskrivelse: 'Innsatsgruppe for gjeldende vedtak § 14 a',
            sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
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
            header: 'Hovedmål',
            beskrivelse: 'Hovedmål for gjeldende vedtak § 14 a',
            sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_HOVEDMAL,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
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
            header: 'Vedtaksdato',
            beskrivelse: 'Vedtaksdato for gjeldende vedtak § 14 a',
            sorteringsfelt: Sorteringsfelt.GJELDENDE_VEDTAK_14A_VEDTAKSDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.vedtak14a.gjeldendeVedtak14a?.fattetDato} tomTekst="-" />
        },
        {
            id: 'enslige-forsorgere-utlop-overgangsstonad',
            kolonne: Kolonne.ENSLIGE_FORSORGERE_UTLOP_OVERGANGSSTONAD,
            header: 'Utløp overgangsstønad',
            beskrivelse: 'Utløpsdato for overgangsstønad',
            sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_UTLOP_YTELSE,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.ensligeForsorgereOvergangsstonad?.utlopsDato} />
        },
        {
            id: 'enslige-forsorgere-vedtaksperiode',
            kolonne: Kolonne.ENSLIGE_FORSORGERE_VEDTAKSPERIODE,
            header: 'Type vedtaksperiode overgangsstønad',
            beskrivelse: 'Type vedtaksperiode for overgangsstønad',
            sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_VEDTAKSPERIODETYPE,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle tekst={bruker.ytelser.ensligeForsorgereOvergangsstonad?.vedtaksPeriodetype} tomTekst="-" />
            )
        },
        {
            id: 'enslige-forsorgere-aktivitetsplikt',
            kolonne: Kolonne.ENSLIGE_FORSORGERE_AKIVITETSPLIKT,
            header: 'Om aktivitetsplikt overgangsstønad',
            beskrivelse: 'Om bruker har aktivitetsplikt på overgangsstønad',
            sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_AKTIVITETSPLIKT,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
                    tekst={mapOmAktivitetsPlikt(bruker.ytelser.ensligeForsorgereOvergangsstonad?.harAktivitetsplikt)}
                />
            )
        },
        {
            id: 'enslige-forsorgere-om-barnet',
            kolonne: Kolonne.ENSLIGE_FORSORGERE_OM_BARNET,
            header: 'Om barnet',
            beskrivelse: 'Dato når barnet er hhv. 6 mnd/1 år gammelt',
            sorteringsfelt: Sorteringsfelt.ENSLIGE_FORSORGERE_OM_BARNET,
            width: STANDARD_BREDDE,
            bodyCell: bruker => (
                <TekstCelle
                    tekst={oppfolingsdatoEnsligeForsorgere(
                        bruker.ytelser.ensligeForsorgereOvergangsstonad?.yngsteBarnsFodselsdato
                    )}
                />
            )
        },
        {
            id: 'barn-under-18-aar',
            kolonne: Kolonne.BARN_UNDER_18_AAR,
            header: 'Barn under 18 år',
            beskrivelse: 'Antall og alder på barn under 18 år',
            sorteringsfelt: Sorteringsfelt.BARN_UNDER_18_AR,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={barnUnder18AarTekst(bruker.barnUnder18AarData)} />
        },
        {
            id: 'utdanning-og-situasjon-sist-endret',
            kolonne: Kolonne.UTDANNING_OG_SITUASJON_SIST_ENDRET,
            header: 'Dato sist endret',
            beskrivelse: 'Dato personen sist ga informasjon om situasjon eller utdanning',
            sorteringsfelt: Sorteringsfelt.UTDANNING_OG_SITUASJON_SIST_ENDRET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.arbeidssoekerregisteret?.utdanningOgSituasjonSistEndret} />
        },
        {
            id: 'huskelapp-kommentar',
            kolonne: Kolonne.HUSKELAPP_KOMMENTAR,
            header: 'Huskelapp',
            beskrivelse: 'Huskelapp',
            sorteringsfelt: Sorteringsfelt.HUSKELAPP_KOMMENTAR,
            width: HUSKELAPP_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={huskelappForhandsvisning(bruker.huskelapp?.kommentar)} />
        },
        {
            id: 'huskelapp-frist',
            kolonne: Kolonne.HUSKELAPP_FRIST,
            header: 'Frist huskelapp',
            beskrivelse: 'Fristen som er satt på huskelappen',
            sorteringsfelt: Sorteringsfelt.HUSKELAPP_FRIST,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.huskelapp?.frist} />
        },
        {
            id: 'huskelapp-sist-endret',
            kolonne: Kolonne.HUSKELAPP_SIST_ENDRET,
            header: 'Huskelapp sist endret',
            beskrivelse: 'Datoen huskelappen er opprettet eller sist endret',
            sorteringsfelt: Sorteringsfelt.HUSKELAPP_SIST_ENDRET,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.huskelapp?.endretDato} />
        },
        {
            id: 'aap-kelvin-vedtak-tom',
            kolonne: Kolonne.AAP_KELVIN_TOM_VEDTAKSDATO,
            header: 'AAP-vedtak t.o.m. (Kelvin)',
            beskrivelse: 'AAP-vedtak til og med (Kelvin)',
            sorteringsfelt: Sorteringsfelt.AAP_KEVLIN_VEDTAK_TOM_DATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.aap?.vedtaksdatoTilOgMed} />
        },
        {
            id: 'aap-kelvin-maksdato',
            kolonne: Kolonne.AAP_KELVIN_MAKSDATO,
            header: 'Maksdato AAP (Kelvin)',
            beskrivelse: 'Maksdato er siste dag med mulig rett til AAP',
            sorteringsfelt: Sorteringsfelt.AAP_KELVIN_MAKSDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.aap?.maksdato} />
        },
        {
            id: 'aap-kelvin-rettighet',
            kolonne: Kolonne.AAP_KELVIN_RETTIGHET,
            header: 'Rettighet AAP (Kelvin)',
            beskrivelse: 'Rettighet AAP (Kelvin)',
            sorteringsfelt: Sorteringsfelt.AAP_KELVIN_RETTIGHET,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.ytelser.aap?.rettighetstype} tomTekst="-" />
        },
        {
            id: 'tiltakspenger-vedtak-tom',
            kolonne: Kolonne.TILTAKSPENGER_VEDTAKSDATO_TOM,
            header: 'Vedtak t.o.m. (tiltakspenger)',
            beskrivelse: 'Tiltakspenger vedtak til og med (TPSAK)',
            sorteringsfelt: Sorteringsfelt.TILTAKSPENGER_VEDTAKSDATO_TOM,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.tiltakspenger?.vedtaksdatoTilOgMed} />
        },
        {
            id: 'tiltakspenger-rettighet',
            kolonne: Kolonne.TILTAKSPENGER_RETTIGHET,
            header: 'Rettighet (tiltakspenger)',
            beskrivelse: 'Rettighet tiltakspenger (TPSAK)',
            sorteringsfelt: Sorteringsfelt.TILTAKSPENGER_RETTIGHET,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.ytelser.tiltakspenger?.rettighet} tomTekst="-" />
        },
        {
            id: 'dagpenger-resterende-dager',
            kolonne: Kolonne.DAGPENGER_ANTALL_RESTERENDE_DAGER,
            header: 'Gjenstående dager dagpenger siste beregning (DPSAK)',
            beskrivelse: 'Gjenstående dager rettighet dagpenger v/siste beregning (DPSAK)',
            sorteringsfelt: Sorteringsfelt.DAGPENGER_ANTALL_RESTERENDE_DAGER,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.ytelser.dagpenger?.resterendeDager} tomTekst="-" />
        },
        {
            id: 'dagpenger-rettighet',
            kolonne: Kolonne.DAGPENGER_RETTIGHETSTYPE,
            header: 'Rettighet dagpenger (DPSAK)',
            beskrivelse: 'Rettighet dagpenger (DPSAK)',
            sorteringsfelt: Sorteringsfelt.DAGPENGER_RETTIGHETSTYPE,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.ytelser.dagpenger?.rettighetstype} tomTekst="-" />
        },
        {
            id: 'dagpenger-stans',
            kolonne: Kolonne.DAGPENGER_STANS,
            header: 'Utløp dagpenger (DPSAK)',
            beskrivelse: 'Utløp dagpenger (DPSAK)',
            sorteringsfelt: Sorteringsfelt.DAGPENGER_STANS,
            width: DATO_BREDDE,
            bodyCell: bruker =>
                bruker.ytelser.dagpenger !== null && !bruker.ytelser.dagpenger?.datoStans ? (
                    <TekstCelle tekst="Løpende" />
                ) : (
                    <DatoCelle dato={bruker.ytelser.dagpenger?.datoStans} />
                )
        },
        {
            id: 'ungdomsprogram-startdato',
            kolonne: Kolonne.UNGDOMSPROGRAM_STARTDATO,
            header: 'Ungdomsprog.-ytelse start',
            beskrivelse: 'Startdato ungdomsprogram-ytelse',
            sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_STARTDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.ungdomsprogram?.startdato} />
        },
        {
            id: 'ungdomsprogram-maksdato',
            kolonne: Kolonne.UNGDOMSPROGRAM_MAKSDATO,
            header: 'Ungdomsprog.-ytelse maksdato',
            beskrivelse: 'Maksdato ungdomsprogram-ytelse',
            sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_MAKSDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.ungdomsprogram?.maksdato} />
        },
        {
            id: 'ungdomsprogram-sluttdato',
            kolonne: Kolonne.UNGDOMSPROGRAM_SLUTTDATO,
            header: 'Ungdomsprog.-ytelse sluttdato',
            beskrivelse: 'Sluttdato ungdomsprogram-ytelse',
            sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_SLUTTDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.ungdomsprogram?.sluttdato} />
        },
        {
            id: 'ungdomsprogram-rettighet',
            kolonne: Kolonne.UNGDOMSPROGRAM_RETTIGHET,
            header: 'Rettighet',
            beskrivelse: 'Rettighet kan være Ordinær eller Unntak.',
            sorteringsfelt: Sorteringsfelt.UNGDOMSPROGRAM_RETTIGHET,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.ytelser.ungdomsprogram?.rettighet} tomTekst="-" />
        },
        {
            id: 'uforetrygd-virkningsdato',
            kolonne: Kolonne.UFORETRYGD_VIRKNINGSDATO,
            header: 'Første virkningsdato uføretrygd',
            beskrivelse: 'Første virkningsdato uføretrygd',
            sorteringsfelt: Sorteringsfelt.UFORETRYGD_VIRKNINGSDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.ytelser.uforetrygd?.virkningsdato} />
        },
        {
            id: 'uforetrygd-uforegrad',
            kolonne: Kolonne.UFORETRYGD_UFOREGRAD,
            header: 'Uføregrad',
            beskrivelse: 'Uføregrad',
            sorteringsfelt: Sorteringsfelt.UFORETRYGD_UFOREGRAD,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.ytelser.uforetrygd?.uforegrad} tomTekst="-" />
        },
        {
            id: 'sykmeldt-startdato',
            kolonne: Kolonne.SYKMELDT_STARTDATO,
            header: 'Første sykefraværsdato',
            beskrivelse: 'Første sykefraværsdato',
            sorteringsfelt: Sorteringsfelt.SYKMELDT_STARTDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.sykmeldt?.startdato} />
        },
        {
            id: 'sykmeldt-sluttdato',
            kolonne: Kolonne.SYKMELDT_SLUTTDATO,
            header: 'Sluttdato sykmelding',
            beskrivelse: 'Sluttdato sykmelding',
            sorteringsfelt: Sorteringsfelt.SYKMELDT_SLUTTDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.sykmeldt?.sluttdato} />
        },
        {
            id: 'sykmeldt-har-arbeidsgiver',
            kolonne: Kolonne.SYKMELDT_HAR_ARBEIDSGIVER,
            header: 'Sykmeldt har arbeidsgiver',
            beskrivelse: 'Sykmeldt har arbeidsgiver',
            sorteringsfelt: Sorteringsfelt.SYKMELDT_HAR_ARBEIDSGIVER,
            width: STANDARD_BREDDE,
            bodyCell: bruker => <TekstCelle tekst={bruker.sykmeldt?.harArbeidsgiver} tomTekst="-" />
        },
        {
            id: 'arbeidssoekerperiode-startdato',
            kolonne: Kolonne.HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET,
            header: 'Startdato for arbeidssøkerperiode',
            beskrivelse: 'Startdato for arbeidssøkerperiode',
            sorteringsfelt: Sorteringsfelt.ARBEIDSSOEKERREGISTERET_PERIODE_STARTDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.arbeidssoekerregisteret?.arbeidssoekerPeriodeStartdato} />
        },
        {
            id: 'arbeidssoekerperiode-avsluttetdato',
            kolonne: Kolonne.HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET,
            header: 'Sist avsluttet arbeidssøkerperiode',
            beskrivelse: 'Sist avsluttet arbeidssøkerperiode i oppfølgingsperioden',
            sorteringsfelt: Sorteringsfelt.ARBEIDSSOEKERREGISTERET_PERIODE_AVSLUTTETDATO,
            width: DATO_BREDDE,
            bodyCell: bruker => <DatoCelle dato={bruker.arbeidssoekerregisteret?.arbeidssoekerPeriodeAvsluttetdato} />
        },
        {
            id: 'etiketter',
            header: 'Etiketter',
            headerCell: 'Etiketter',
            width: ETIKETTER_BREDDE,
            bodyCell: bruker => (
                <div
                    className="portefoljetabell__etiketter"
                    data-forrige-bruker={forrigeBruker === bruker.fnr || undefined}
                >
                    <Etiketter bruker={bruker} visNyBruker={erMinOversikt} />
                </div>
            )
        }
    ];
}

function dagpengerArenaSorteringsfelt({ytelseDagpengerArena}: FiltervalgModell): Sorteringsfelt | undefined {
    if (filtrertPaDagpengerArenaFilterMedPermittering(ytelseDagpengerArena)) {
        return Sorteringsfelt.DAGPENGER_PERM_UTLOP_UKE;
    }
    if (filtrertPaDagpengerArenaFilterUtenPermittering(ytelseDagpengerArena)) {
        return Sorteringsfelt.DAGPENGER_UTLOP_UKE;
    }
    return undefined;
}

function aapArenaRettighetsperiodeSorteringsfelt(filtervalg: FiltervalgModell): Sorteringsfelt | undefined {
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
}
