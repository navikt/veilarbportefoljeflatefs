import {useEffect} from 'react';
import {connect, useSelector} from 'react-redux';
import {FiltreringLabel} from './filtrering-label';
import {
    alleFargekategoriFilterAlternativer,
    ferdigfilterListeLabelTekst,
    MINE_FARGEKATEGORIER
} from '../filter-konstanter';
import {EnhetModell} from '../../typer/enhet-og-veiledere-modeller';
import {Filtervalg, FiltervalgModell} from '../../typer/filtervalg-modell';
import {oppdaterKolonneAlternativer, OversiktType} from '../../ducks/ui/valgte-kolonner';
import {hentMineFilterForVeileder} from '../../ducks/mine-filter';
import {clearFiltervalg, endreFiltervalg, fjern, initialState, slettEnkeltFilter} from '../../ducks/filtrering';
import {pagineringSetup} from '../../ducks/paginering';
import {avmarkerValgtMineFilter} from '../../ducks/lagret-filter-ui-state';
import {LagLabelForFiltervalg} from './LagLabelForFiltervalg';
import {useAppDispatch} from '../../hooks/redux/use-app-dispatch';
import {Chips, VStack} from '@navikt/ds-react';
import {FiltreringAlert} from './filtrering-alert';
import {AppState} from '../../reducer';
import {useFeatureSelector} from '../../hooks/redux/use-feature-selector';
import {SISTE_OPPFOLGING} from '../../konstanter';
import {erOppfolgingsvalg, stotterSisteOppfolging} from '../filtrering-status/filter-utils';
import {alleOppfolgingstyper, oppfolgingstyper} from '../filtrering-status/siste-oppfolging-filter-utils';
import {endreOppfolgingFilter} from '../../ducks/siste-oppfolging-filter';
import {formaterTilNorskDateString} from '../../utils/dato-utils';

interface FiltreringLabelContainerProps {
    enhettiltak: EnhetModell;
    actions: {
        slettAlle: () => void;
        slettEnkelt: (filterNavn: string, filterValue: boolean | string | null) => void;
    };
    filtervalg: FiltervalgModell;
    className: string;
    oversiktType: OversiktType;
}

function FiltreringLabelContainer({
    filtervalg,
    enhettiltak,
    actions: {slettAlle, slettEnkelt},
    className,
    oversiktType
}: FiltreringLabelContainerProps) {
    const dispatch = useAppDispatch();
    const harFeature = useFeatureSelector();
    const visOppfolging = harFeature(SISTE_OPPFOLGING) && stotterSisteOppfolging(oversiktType);
    const oppfolging = useSelector((state: AppState) =>
        visOppfolging ? state.sisteOppfolgingFilter[oversiktType] : undefined
    );

    useEffect(() => {
        dispatch(hentMineFilterForVeileder());
    }, [dispatch]);

    const filterLabels = Object.entries(filtervalg)
        .map(([valgtFilter, valgteFilteralternativer]) => {
            return LagLabelForFiltervalg({
                valgtFilter,
                valgteFilteralternativer:
                    valgtFilter === Filtervalg.ferdigfilterListe
                        ? filtervalg.ferdigfilterListe.filter(filter => !erOppfolgingsvalg(filter))
                        : valgteFilteralternativer,
                slettEnkeltfilter: slettEnkelt,
                enhettiltak
            });
        })
        .reduce((acc, l) => [...acc, ...l], []);

    if (visOppfolging && oppfolging) {
        const dato = formaterTilNorskDateString(oppfolging.fraDato);
        const hovedvalg = filtervalg.ferdigfilterListe.find(erOppfolgingsvalg);
        if (dato) {
            filterLabels.push(
                <FiltreringLabel
                    key="oppfolging-fra-dato"
                    label={`Siste oppfølging f.o.m. ${dato}`}
                    slettFilter={() =>
                        dispatch(
                            endreOppfolgingFilter({
                                oversikt: oversiktType,
                                endring: {fraDato: undefined, datoFeil: undefined}
                            })
                        )
                    }
                />
            );
        }

        if (hovedvalg) {
            const typer = oppfolging.typer.length ? oppfolging.typer : alleOppfolgingstyper;
            const typenavn = oppfolgingstyper.filter(type => typer.includes(type.value)).map(type => type.label);
            filterLabels.push(
                <FiltreringLabel
                    key="oppfolging-hovedvalg"
                    label={`${ferdigfilterListeLabelTekst[hovedvalg]}: ${typenavn.join(', ')}`}
                    slettFilter={() => {
                        dispatch(endreOppfolgingFilter({oversikt: oversiktType, endring: {typer: []}}));
                        slettEnkelt(Filtervalg.ferdigfilterListe, hovedvalg);
                    }}
                />
            );
        }
    }

    if (filterLabels.length > 0) {
        filterLabels.push(
            <FiltreringLabel
                key="slett-alle"
                label="Nullstill filtervalg"
                slettFilter={slettAlle}
                skalHaKryssIkon={false}
                dataColor="neutral"
            />
        );
    }

    return (
        <VStack gap="space-16" className={className}>
            <FiltreringAlert oversiktType={oversiktType} />
            <Chips data-testid="filtrering_label-container">{filterLabels}</Chips>
        </VStack>
    );
}

const mapDispatchToProps = (dispatch, ownProps) => ({
    actions: {
        slettAlle: () => {
            dispatch(pagineringSetup({side: 1}));
            dispatch(clearFiltervalg(ownProps.oversiktType as OversiktType));
            oppdaterKolonneAlternativer(dispatch, initialState, ownProps.oversiktType as OversiktType);
        },
        slettEnkelt: (filterKey: string, filterValue: boolean | string | null) => {
            dispatch(pagineringSetup({side: 1}));
            dispatch(slettEnkeltFilter(filterKey, filterValue, ownProps.oversiktType as OversiktType));
            dispatch(avmarkerValgtMineFilter(ownProps.oversiktType));

            if (filterValue === MINE_FARGEKATEGORIER) {
                dispatch(endreFiltervalg(Filtervalg.fargekategorier, [], ownProps.oversiktType as OversiktType));
            }
            if (
                alleFargekategoriFilterAlternativer.some(f => f === filterValue) &&
                ownProps.filtervalg.fargekategorier.length === 1
            ) {
                dispatch(
                    endreFiltervalg(
                        Filtervalg.ferdigfilterListe,
                        ownProps.filtervalg.ferdigfilterListe.filter(f => f !== MINE_FARGEKATEGORIER),
                        ownProps.oversiktType as OversiktType
                    )
                );
            }

            const oppdatertFiltervalg = {
                ...ownProps.filtervalg,
                [filterKey]: fjern(filterKey, ownProps.filtervalg[filterKey], filterValue)
            };
            oppdaterKolonneAlternativer(dispatch, oppdatertFiltervalg, ownProps.oversiktType as OversiktType);
        }
    }
});

export default connect(null, mapDispatchToProps)(FiltreringLabelContainer);
