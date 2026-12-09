import {ChangeEvent} from 'react';
import {DatePicker, Detail, HGrid, Label, RadioGroup, ReadMore, useDatepicker, VStack} from '@navikt/ds-react';
import {endreFiltervalg} from '../../ducks/filtrering';
import {CHECKBOX_FILTER, fjernFerdigfilter, leggTilFerdigFilter} from './filter-utils';
import {Filtervalg, FiltervalgModell} from '../../typer/filtervalg-modell';
import {pagineringSetup} from '../../ducks/paginering';
import {
    CV_KAN_DELES_STILLING_FRA_NAV,
    ferdigfilterListeLabelTekst,
    I_AVTALT_AKTIVITET,
    IKKE_I_AVTALT_AKTIVITET,
    KANDIDAT_FOR_UTMELDING,
    MINE_HUSKELAPPER,
    MOTER_IDAG,
    NYE_BRUKERE_FOR_VEILEDER,
    HAR_HATT_OPPFOLGING,
    HAR_IKKE_HATT_OPPFOLGING,
    TILTAKSHENDELSER,
    TRENGER_OPPFOLGINGSVEDTAK,
    UDELT_SAMTALEREFERAT,
    UFORDELTE_BRUKERE,
    UNDER_VURDERING,
    UTGATTE_VARSEL,
    UTLOPTE_AKTIVITETER,
    VENTER_PA_SVAR_FRA_BRUKER,
    VENTER_PA_SVAR_FRA_NAV
} from '../filter-konstanter';
import {oppdaterKolonneAlternativer, OversiktType} from '../../ducks/ui/valgte-kolonner';
import {BarInputCheckbox} from '../../components/barinput/barinput-checkbox';
import {BarInputRadio} from '../../components/barinput/barinput-radio';
import {tekstAntallBrukere} from '../../utils/tekst-utils';
import {useFeatureSelector} from '../../hooks/redux/use-feature-selector';
import {SISTE_OPPFOLGING, VIS_MELDING_OM_BRUKERE_MED_ADRESSEBESKYTTELSE_ELLER_SKJERMING} from '../../konstanter';
import {FilterStatusMineFargekategorier} from './fargekategori';
import {StatustallInnhold} from '../../ducks/statustall/statustall-typer';
import {useAppDispatch} from '../../hooks/redux/use-app-dispatch';

/** Denne typen tek i mot StatustallEnhet og StatustallVeileder på formatet til StatustallEnhet.
 * Dersom vi er i Min oversikt får vi inn StatustallVeileder og utenBrukerinnsyn vil vere `null`.
 * På Enhetens oversikt får vi inn StatustallEnhet og har data for begge nøklar i objektet. */
export interface StatustallForStatusfane {
    medBrukerinnsyn: StatustallInnhold;
    utenBrukerinnsyn: StatustallInnhold | null;
}

interface FiltreringStatusProps {
    filtervalg: FiltervalgModell;
    oversiktType: OversiktType;
    statustall: StatustallForStatusfane;
}

export function FiltreringStatus({filtervalg, oversiktType, statustall}: FiltreringStatusProps) {
    const {utenBrukerinnsyn: statustallUtenBrukerinnsyn, medBrukerinnsyn: statustallMedBrukerinnsyn} = statustall;
    const ferdigfilterListe = filtervalg.ferdigfilterListe;
    const statustallTotalt = statustallMedBrukerinnsyn.totalt + (statustallUtenBrukerinnsyn?.totalt ?? 0);
    const harFeature = useFeatureSelector();
    const visSisteOppfolging = harFeature(SISTE_OPPFOLGING) && oversiktType === OversiktType.minOversikt;
    const visBrukereMedAdressebeskyttelseEllerSkjermingStatus =
        useFeatureSelector()(VIS_MELDING_OM_BRUKERE_MED_ADRESSEBESKYTTELSE_ELLER_SKJERMING) &&
        oversiktType === OversiktType.enhetensOversikt &&
        statustallUtenBrukerinnsyn !== null &&
        (statustallUtenBrukerinnsyn.ufordelteBrukere > 0 || statustallUtenBrukerinnsyn.venterPaSvarFraNAV > 0);

    const dispatch = useAppDispatch();
    const fraDato = useDatepicker();
    const tilDato = useDatepicker();
    const valgtOppfolging =
        ferdigfilterListe.find(filter => filter === HAR_HATT_OPPFOLGING || filter === HAR_IKKE_HATT_OPPFOLGING) ?? '';
    function dispatchFiltreringStatusChanged(ferdigFilterListe) {
        dispatch(pagineringSetup({side: 1}));
        dispatch(endreFiltervalg(Filtervalg.ferdigfilterListe, ferdigFilterListe, oversiktType));
        oppdaterKolonneAlternativer(dispatch, {...filtervalg, ferdigfilterListe: ferdigFilterListe}, oversiktType);
    }

    function handleCheckboxChange(e: ChangeEvent<HTMLInputElement>) {
        const nyeFerdigfilterListe = e.target.checked
            ? leggTilFerdigFilter(ferdigfilterListe!, e.target.value)
            : fjernFerdigfilter(ferdigfilterListe!, e.target.value);
        dispatchFiltreringStatusChanged(nyeFerdigfilterListe);
    }

    function handleRadioButtonChange(e: ChangeEvent<HTMLInputElement>) {
        const nyeFerdigfilterListe = leggTilFerdigFilter(ferdigfilterListe!, e.target.value);
        dispatchFiltreringStatusChanged(nyeFerdigfilterListe);
        oppdaterKolonneAlternativer(
            dispatch,
            {
                ...filtervalg,
                ferdigfilterListe: nyeFerdigfilterListe
            },
            oversiktType
        );
    }

    return (
        <div className="filtrering-oversikt panel">
            <Label className="filtrering-oversikt__totalt-antall">{tekstAntallBrukere(statustallTotalt)}</Label>
            {visBrukereMedAdressebeskyttelseEllerSkjermingStatus && statustallUtenBrukerinnsyn !== null && (
                <ReadMore header={`Adressebeskyttelse/skjerming (${statustallUtenBrukerinnsyn.totalt})`}>
                    {statustallUtenBrukerinnsyn.ufordelteBrukere > 0 && (
                        <Detail>{`Ufordelte brukere (${statustallUtenBrukerinnsyn.ufordelteBrukere})`}</Detail>
                    )}
                    {statustallUtenBrukerinnsyn.venterPaSvarFraNAV > 0 && (
                        <Detail>{`Venter på svar fra Nav (${statustallUtenBrukerinnsyn.venterPaSvarFraNAV})`}</Detail>
                    )}
                    <br />
                    <Detail>
                        Du må ha spesiell tilgang for å se disse brukerne, og de er ikke regnet med i statustallene
                        under.
                    </Detail>
                </ReadMore>
            )}
            <div className="filter-checkboks-container">
                {oversiktType === OversiktType.minOversikt ? (
                    <BarInputCheckbox
                        filterNavn="nyeBrukere"
                        antall={statustallMedBrukerinnsyn.nyeBrukereForVeileder}
                        handleChange={handleCheckboxChange}
                        checked={ferdigfilterListe.includes(NYE_BRUKERE_FOR_VEILEDER)}
                        labelTekst={'Nye brukere'}
                        filterVerdi={NYE_BRUKERE_FOR_VEILEDER}
                    />
                ) : (
                    <BarInputCheckbox
                        filterNavn="ufordeltebruker"
                        antall={statustallMedBrukerinnsyn.ufordelteBrukere}
                        handleChange={handleCheckboxChange}
                        checked={ferdigfilterListe.includes(UFORDELTE_BRUKERE)}
                        labelTekst={'Ufordelte brukere'}
                        filterVerdi={UFORDELTE_BRUKERE}
                    />
                )}
            </div>
            <RadioGroup
                hideLegend
                legend=""
                value={ferdigfilterListe.filter(ferdigFilter => !CHECKBOX_FILTER.includes(ferdigFilter))[0] ?? ''}
            >
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={TRENGER_OPPFOLGINGSVEDTAK}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[TRENGER_OPPFOLGINGSVEDTAK]}
                        statustall={statustallMedBrukerinnsyn.trengerOppfolgingsvedtak}
                    />
                    <BarInputRadio
                        filterVerdi={UNDER_VURDERING}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[UNDER_VURDERING]}
                        statustall={statustallMedBrukerinnsyn.underVurdering}
                    />
                </div>
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={VENTER_PA_SVAR_FRA_NAV}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[VENTER_PA_SVAR_FRA_NAV]}
                        statustall={statustallMedBrukerinnsyn.venterPaSvarFraNAV}
                    />
                    <BarInputRadio
                        filterVerdi={VENTER_PA_SVAR_FRA_BRUKER}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[VENTER_PA_SVAR_FRA_BRUKER]}
                        statustall={statustallMedBrukerinnsyn.venterPaSvarFraBruker}
                    />
                    <BarInputRadio
                        filterVerdi={MOTER_IDAG}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[MOTER_IDAG]}
                        statustall={statustallMedBrukerinnsyn.moterMedNAVIdag}
                        testId="filter_checkboks-container_avtaltMoteMedNav"
                    />
                    <BarInputRadio
                        filterVerdi={TILTAKSHENDELSER}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[TILTAKSHENDELSER]}
                        statustall={statustallMedBrukerinnsyn.tiltakshendelser}
                    />
                </div>
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={UTGATTE_VARSEL}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[UTGATTE_VARSEL]}
                        statustall={statustallMedBrukerinnsyn.utgatteVarsel}
                    />
                    <BarInputRadio
                        filterVerdi={UDELT_SAMTALEREFERAT}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[UDELT_SAMTALEREFERAT]}
                        statustall={statustallMedBrukerinnsyn.udelteSamtalereferat}
                    />
                    <BarInputRadio
                        filterVerdi={CV_KAN_DELES_STILLING_FRA_NAV}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[CV_KAN_DELES_STILLING_FRA_NAV]}
                        statustall={statustallMedBrukerinnsyn.cvKanDelesStillingFraNav}
                    />
                    <BarInputRadio
                        labelTekst={ferdigfilterListeLabelTekst[UTLOPTE_AKTIVITETER]}
                        handleChange={handleRadioButtonChange}
                        filterVerdi={UTLOPTE_AKTIVITETER}
                        statustall={statustallMedBrukerinnsyn.utlopteAktiviteter}
                    />
                    <BarInputRadio
                        filterVerdi={IKKE_I_AVTALT_AKTIVITET}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[IKKE_I_AVTALT_AKTIVITET]}
                        statustall={statustallMedBrukerinnsyn.ikkeIavtaltAktivitet}
                    />
                    <BarInputRadio
                        filterVerdi={I_AVTALT_AKTIVITET}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[I_AVTALT_AKTIVITET]}
                        statustall={statustallMedBrukerinnsyn.iavtaltAktivitet}
                        testId="filter_checkboks-container_iavtaltAktivitet"
                    />
                </div>
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={KANDIDAT_FOR_UTMELDING}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[KANDIDAT_FOR_UTMELDING]}
                        statustall={statustallMedBrukerinnsyn.kandidatForUtmelding}
                    />
                </div>
                {oversiktType === OversiktType.minOversikt && visSisteOppfolging && (
                    <div className="forste-barlabel-i-gruppe">
                        <VStack gap="space-16">
                            <Label as="h3" size="small">
                                {'Siste oppfølging'}
                            </Label>
                            <HGrid columns={2} gap="space-8">
                                <DatePicker {...fraDato.datepickerProps}>
                                    <DatePicker.Input {...fraDato.inputProps} label="Periode f.o.m" size="small" />
                                </DatePicker>
                                <DatePicker {...tilDato.datepickerProps}>
                                    <DatePicker.Input {...tilDato.inputProps} label="Periode t.o.m" size="small" />
                                </DatePicker>
                            </HGrid>
                            <RadioGroup legend="Oppfølging i valgt periode" size="small" value={valgtOppfolging}>
                                <BarInputRadio
                                    filterVerdi={HAR_HATT_OPPFOLGING}
                                    handleChange={handleRadioButtonChange}
                                    labelTekst={ferdigfilterListeLabelTekst[HAR_HATT_OPPFOLGING]}
                                    statustall={0}
                                />
                                <BarInputRadio
                                    filterVerdi={HAR_IKKE_HATT_OPPFOLGING}
                                    handleChange={handleRadioButtonChange}
                                    labelTekst={ferdigfilterListeLabelTekst[HAR_IKKE_HATT_OPPFOLGING]}
                                    statustall={0}
                                />
                            </RadioGroup>
                        </VStack>
                    </div>
                )}
                <div className="forste-barlabel-i-gruppe">
                    {oversiktType === OversiktType.minOversikt && (
                        <BarInputRadio
                            filterVerdi={MINE_HUSKELAPPER}
                            handleChange={handleRadioButtonChange}
                            labelTekst={ferdigfilterListeLabelTekst[MINE_HUSKELAPPER]}
                            statustall={statustallMedBrukerinnsyn.mineHuskelapper}
                        />
                    )}
                    <FilterStatusMineFargekategorier oversiktType={oversiktType} />
                </div>
            </RadioGroup>
        </div>
    );
}
