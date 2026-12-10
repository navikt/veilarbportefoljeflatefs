import {CSSProperties, useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {BodyShort} from '@navikt/ds-react';
import {DataGrid} from '@navikt/ds-react/PREVIEW/DataGrid';
import {HuskelappPanelvisning} from '../minoversikt/huskelapp/panelvisning/HuskelappPanelvisning';
import {OversiktType} from '../ducks/ui/valgte-kolonner';
import {hentHuskelappForBruker, settBrukerSomMarkert} from '../ducks/portefolje';
import {nullstillBrukerfeil} from '../ducks/brukerfeilmelding';
import {STATUS} from '../ducks/utils';
import {AppState} from '../reducer';
import {usePortefoljeSelector} from '../hooks/redux/use-portefolje-selector';
import {useSetPortefoljeSortering} from '../hooks/portefolje/use-sett-sortering';
import {useBrukerIKontekstSelector} from '../hooks/redux/use-bruker-i-kontekst-selector';
import {useAppDispatch} from '../hooks/redux/use-app-dispatch';
import {useOnUnmount} from '../hooks/use-on-unmount';
import {updateLastPath} from '../utils/url-utils';
import {getFeilmeldingForReducer} from '../innholdslaster/get-feilmelding-for-reducer';
import {loggVisningAvAlert} from '../umami/logg-visning-av-alert';
import {BrukerModell} from '../typer/bruker-modell';
import {huskelappPanelKolonne, tilDataGridSortering} from './kolonner';
import {useKolonner} from './use-kolonner';
import './portefoljetabell.css';

interface Props {
    oversiktType: OversiktType;
    stickyTop?: number;
}

const innstillinger: DataGrid.Settings = {
    zebraStripes: true,
    textSize: 'small',
    rowDensity: 'tight',
    columnDividers: true,
    truncateContent: false,
    stickyColumns: {start: 1, end: 1}
};

export function PortefoljeTabell({oversiktType, stickyTop = 0}: Props) {
    const dispatch = useAppDispatch();
    const forrigeBruker = useBrukerIKontekstSelector();
    const {brukerModell, enhetId, portefolje, sorteringsfelt, sorteringsrekkefolge} =
        usePortefoljeSelector(oversiktType);
    const veiledere = useSelector((state: AppState) => state.veiledere);
    const settSortering = useSetPortefoljeSortering(oversiktType);
    const kolonner = useKolonner(oversiktType);
    const [apneHuskelapper, setApneHuskelapper] = useState<string[]>([]);
    const tabellRef = useRef<HTMLTableElement>(null);

    const erMinOversikt = oversiktType === OversiktType.minOversikt;
    const tilordningerStatus = portefolje.tilordningerstatus !== STATUS.RELOADING ? STATUS.OK : STATUS.RELOADING;
    const avhengigheter = erMinOversikt
        ? [portefolje, {status: tilordningerStatus}]
        : [portefolje, veiledere, {status: tilordningerStatus}];
    const feilendeAvhengighet = avhengigheter.find(avhengighet => avhengighet.status === STATUS.ERROR);
    const feilmelding = feilendeAvhengighet
        ? (getFeilmeldingForReducer(feilendeAvhengighet) ?? 'Det skjedde en feil ved innlastningen av data')
        : undefined;

    const brukere = useMemo(() => (enhetId && !feilmelding ? brukerModell : []), [enhetId, feilmelding, brukerModell]);
    const markerteBrukere = useMemo(() => brukere.filter(b => b.markert).map(b => b.guid), [brukere]);

    useOnUnmount(() => {
        if (erMinOversikt) {
            updateLastPath();
        }
    });

    useEffect(() => {
        if (feilmelding) {
            loggVisningAvAlert({variant: 'error', tekst: feilmelding});
        }
    }, [feilmelding]);

    const forrigeBrukerVises = brukere.some(bruker => bruker.fnr === forrigeBruker);
    useLayoutEffect(() => {
        if (forrigeBrukerVises) {
            tabellRef.current?.querySelector('[data-forrige-bruker]')?.closest('tr')?.scrollIntoView({block: 'center'});
        }
    }, [forrigeBrukerVises]);

    const markerBrukere = (ider: string[]) => {
        brukere
            .filter(bruker => !!bruker.markert !== ider.includes(bruker.guid))
            .forEach(bruker => dispatch(settBrukerSomMarkert(bruker.guid, ider.includes(bruker.guid))));
        dispatch(nullstillBrukerfeil());
    };

    const apneHuskelapp = (fnrListe: string[]) => {
        fnrListe
            .filter(fnr => !apneHuskelapper.includes(fnr))
            .forEach(fnr => dispatch(hentHuskelappForBruker(fnr, enhetId!)));
        setApneHuskelapper(fnrListe);
    };

    const tabellKolonner = useMemo(
        () => (erMinOversikt ? [...kolonner, huskelappPanelKolonne(apneHuskelapper, apneHuskelapp)] : kolonner),
        [kolonner, erMinOversikt, apneHuskelapper, enhetId]
    );

    return (
        <div
            className={erMinOversikt ? 'portefoljetabell portefoljetabell--huskelapp' : 'portefoljetabell'}
            style={{'--portefoljetabell-sticky-top': `${stickyTop}px`} as CSSProperties}
            data-testid="portefoljetabell"
        >
            <DataGrid
                columns={tabellKolonner}
                data={brukere}
                getRowId={bruker => bruker.guid}
                isLoading={!feilmelding && avhengigheter.some(avhengighet => avhengighet.status !== STATUS.OK)}
                settings={innstillinger}
                selection={{
                    mode: 'multiple',
                    selectedRowIds: markerteBrukere,
                    onSelectedRowIdsChange: markerBrukere,
                    enableRowSelection: ({row}) => row.fnr !== ''
                }}
            >
                <DataGrid.Table
                    ref={tabellRef}
                    layout="fixed"
                    selectionTrigger="control"
                    loadingContent={brukere.length > 0 ? {variant: 'overlay'} : {variant: 'skeleton', rows: 10}}
                    emptyContent={feilmelding ? <BodyShort>Ingen brukere</BodyShort> : 'Ingen brukere'}
                    sorting={{
                        sortOrder: tilDataGridSortering(kolonner, sorteringsfelt, sorteringsrekkefolge),
                        onSortOrderChange: (_, {columnId}) =>
                            settSortering(kolonner.find(kolonne => kolonne.id === columnId)?.sorteringsfelt),
                        allowMultiSort: false
                    }}
                    detailsPanel={
                        erMinOversikt
                            ? {
                                  getContent: (bruker: BrukerModell) =>
                                      bruker.huskelapp && (
                                          <HuskelappPanelvisning huskelapp={bruker.huskelapp} bruker={bruker} />
                                      ),
                                  isRowExpandable: (bruker: BrukerModell) => !!bruker.huskelapp,
                                  expandedRowIds: apneHuskelapper,
                                  onExpandedRowIdsChange: apneHuskelapp
                              }
                            : undefined
                    }
                />
            </DataGrid>
        </div>
    );
}
