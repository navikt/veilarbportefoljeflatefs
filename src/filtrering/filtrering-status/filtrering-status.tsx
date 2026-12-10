import {ChangeEvent} from 'react';
import {DatePicker, HGrid, Label, RadioGroup, useDatepicker, VStack} from '@navikt/ds-react';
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
import {SISTE_OPPFOLGING} from '../../konstanter';
import {FilterStatusMineFargekategorier} from './fargekategori';
import {StatustallInnhold} from '../../ducks/statustall/statustall-typer';
import {useAppDispatch} from '../../hooks/redux/use-app-dispatch';

interface FiltreringStatusProps {
    filtervalg: FiltervalgModell;
    oversiktType: OversiktType;
    statustall: StatustallInnhold;
}

export function FiltreringStatus({filtervalg, oversiktType, statustall}: FiltreringStatusProps) {
    const ferdigfilterListe = filtervalg.ferdigfilterListe;
    const harFeature = useFeatureSelector();
    const visSisteOppfolging = harFeature(SISTE_OPPFOLGING) && oversiktType === OversiktType.minOversikt;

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
            <Label className="filtrering-oversikt__totalt-antall">{tekstAntallBrukere(statustall.totalt)}</Label>
            <div className="filter-checkboks-container">
                {oversiktType === OversiktType.minOversikt ? (
                    <BarInputCheckbox
                        filterNavn="nyeBrukere"
                        antall={statustall.nyeBrukereForVeileder}
                        handleChange={handleCheckboxChange}
                        checked={ferdigfilterListe.includes(NYE_BRUKERE_FOR_VEILEDER)}
                        labelTekst={'Nye brukere'}
                        filterVerdi={NYE_BRUKERE_FOR_VEILEDER}
                    />
                ) : (
                    <BarInputCheckbox
                        filterNavn="ufordeltebruker"
                        antall={statustall.ufordelteBrukere}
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
                        statustall={statustall.trengerOppfolgingsvedtak}
                    />
                    <BarInputRadio
                        filterVerdi={UNDER_VURDERING}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[UNDER_VURDERING]}
                        statustall={statustall.underVurdering}
                    />
                </div>
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={VENTER_PA_SVAR_FRA_NAV}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[VENTER_PA_SVAR_FRA_NAV]}
                        statustall={statustall.venterPaSvarFraNAV}
                    />
                    <BarInputRadio
                        filterVerdi={VENTER_PA_SVAR_FRA_BRUKER}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[VENTER_PA_SVAR_FRA_BRUKER]}
                        statustall={statustall.venterPaSvarFraBruker}
                    />
                    <BarInputRadio
                        filterVerdi={MOTER_IDAG}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[MOTER_IDAG]}
                        statustall={statustall.moterMedNAVIdag}
                        testId="filter_checkboks-container_avtaltMoteMedNav"
                    />
                    <BarInputRadio
                        filterVerdi={TILTAKSHENDELSER}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[TILTAKSHENDELSER]}
                        statustall={statustall.tiltakshendelser}
                    />
                </div>
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={UTGATTE_VARSEL}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[UTGATTE_VARSEL]}
                        statustall={statustall.utgatteVarsel}
                    />
                    <BarInputRadio
                        filterVerdi={UDELT_SAMTALEREFERAT}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[UDELT_SAMTALEREFERAT]}
                        statustall={statustall.udelteSamtalereferat}
                    />
                    <BarInputRadio
                        filterVerdi={CV_KAN_DELES_STILLING_FRA_NAV}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[CV_KAN_DELES_STILLING_FRA_NAV]}
                        statustall={statustall.cvKanDelesStillingFraNav}
                    />
                    <BarInputRadio
                        labelTekst={ferdigfilterListeLabelTekst[UTLOPTE_AKTIVITETER]}
                        handleChange={handleRadioButtonChange}
                        filterVerdi={UTLOPTE_AKTIVITETER}
                        statustall={statustall.utlopteAktiviteter}
                    />
                    <BarInputRadio
                        filterVerdi={IKKE_I_AVTALT_AKTIVITET}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[IKKE_I_AVTALT_AKTIVITET]}
                        statustall={statustall.ikkeIavtaltAktivitet}
                    />
                    <BarInputRadio
                        filterVerdi={I_AVTALT_AKTIVITET}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[I_AVTALT_AKTIVITET]}
                        statustall={statustall.iavtaltAktivitet}
                        testId="filter_checkboks-container_iavtaltAktivitet"
                    />
                </div>
                <div className="forste-barlabel-i-gruppe">
                    <BarInputRadio
                        filterVerdi={KANDIDAT_FOR_UTMELDING}
                        handleChange={handleRadioButtonChange}
                        labelTekst={ferdigfilterListeLabelTekst[KANDIDAT_FOR_UTMELDING]}
                        statustall={statustall.kandidatForUtmelding}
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
                            statustall={statustall.mineHuskelapper}
                        />
                    )}
                    <FilterStatusMineFargekategorier oversiktType={oversiktType} />
                </div>
            </RadioGroup>
        </div>
    );
}
