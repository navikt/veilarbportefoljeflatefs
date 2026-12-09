import {CSSProperties, useMemo} from 'react';
import {useSelector} from 'react-redux';
import {SortState, Table} from '@navikt/ds-react';
import VelgalleCheckboks from '../components/toolbar/velgalle-checkboks';
import FargekategoriIkonTomtBokmerke from '../components/ikoner/fargekategorier/Fargekategoriikon_bokmerke.svg?react';
import HuskelappIkon from '../components/ikoner/huskelapp/Huskelappikon.svg?react';
import {OversiktType} from '../ducks/ui/valgte-kolonner';
import {skalViseFargekategoriKolonne} from '../ducks/ui/valgte-kolonner-selectors';
import {settBrukerSomMarkert} from '../ducks/portefolje';
import {STATUS} from '../ducks/utils';
import {AppState} from '../reducer';
import {usePortefoljeSelector} from '../hooks/redux/use-portefolje-selector';
import {useSetPortefoljeSortering} from '../hooks/portefolje/use-sett-sortering';
import {useBrukerIKontekstSelector} from '../hooks/redux/use-bruker-i-kontekst-selector';
import {useAppDispatch} from '../hooks/redux/use-app-dispatch';
import {useGeografiskbostedSelector} from '../hooks/redux/use-geografiskbosted-selector';
import {useTolkbehovSelector} from '../hooks/redux/use-tolkbehovspraak-selector';
import {useOnUnmount} from '../hooks/use-on-unmount';
import {updateLastPath} from '../utils/url-utils';
import {Innholdslaster} from '../innholdslaster/innholdslaster';
import {Sorteringsfelt, Sorteringsrekkefolge} from '../typer/kolonnesortering';
import {hentSynligeKolonner, KolonneKontekst} from './kolonner';
import {PortefoljeTabellRad} from './data-celler/PortefoljeTabellRad';
import './portefoljetabell.css';

interface Props {
    oversiktType: OversiktType;
    stickyTop?: number;
}

function tilAkselSortering(
    sorteringsfelt: Sorteringsfelt | null | undefined,
    rekkefolge: Sorteringsrekkefolge | null | undefined
): SortState | undefined {
    if (!sorteringsfelt || sorteringsfelt === Sorteringsfelt.IKKE_SATT) {
        return undefined;
    }
    const direction =
        rekkefolge === Sorteringsrekkefolge.stigende
            ? 'ascending'
            : rekkefolge === Sorteringsrekkefolge.synkende
              ? 'descending'
              : 'none';
    return {orderBy: sorteringsfelt, direction};
}

export function PortefoljeTabell({oversiktType, stickyTop = 0}: Props) {
    const dispatch = useAppDispatch();
    const forrigeBruker = useBrukerIKontekstSelector();
    const {brukerModell, enhetId, filtervalg, valgteKolonner, portefolje, sorteringsfelt, sorteringsrekkefolge} =
        usePortefoljeSelector(oversiktType);
    const veiledere = useSelector((state: AppState) => state.veiledere);
    const geografiskBosted = useGeografiskbostedSelector();
    const tolkbehovSpraak = useTolkbehovSelector();
    const settSortering = useSetPortefoljeSortering(oversiktType);

    const erMinOversikt = oversiktType === OversiktType.minOversikt;
    const visFargekategori = erMinOversikt || skalViseFargekategoriKolonne(filtervalg, oversiktType);

    const synligeKolonner = useMemo(
        () => hentSynligeKolonner(valgteKolonner.valgte, filtervalg),
        [valgteKolonner.valgte, filtervalg]
    );

    const kontekst: KolonneKontekst = useMemo(
        () => ({
            filtervalg,
            enhetId: enhetId ?? '',
            valgteKolonner: valgteKolonner.valgte,
            geografiskBosted,
            tolkbehovSpraak,
            veiledere: veiledere.data.veilederListe
        }),
        [filtervalg, enhetId, valgteKolonner.valgte, geografiskBosted, tolkbehovSpraak, veiledere.data.veilederListe]
    );

    const tilordningerStatus = portefolje.tilordningerstatus !== STATUS.RELOADING ? STATUS.OK : STATUS.RELOADING;
    const avhengigheter = erMinOversikt
        ? [portefolje, {status: tilordningerStatus}]
        : [portefolje, veiledere, {status: tilordningerStatus}];

    useOnUnmount(() => {
        if (erMinOversikt) {
            updateLastPath();
        }
    });

    const settMarkert = (fnr: string, markert: boolean) => dispatch(settBrukerSomMarkert(fnr, markert));

    return (
        <Innholdslaster avhengigheter={avhengigheter}>
            <Table
                size="small"
                className="portefoljetabell"
                style={{'--portefoljetabell-sticky-top': `${stickyTop}px`} as CSSProperties}
                data-testid="portefoljetabell"
                sort={tilAkselSortering(sorteringsfelt, sorteringsrekkefolge)}
                onSortChange={settSortering}
                zebraStripes
                stickyHeader
            >
                <Table.Header>
                    <Table.Row>
                        <Table.HeaderCell className="portefoljetabell__checkbokscelle">
                            <VelgalleCheckboks />
                        </Table.HeaderCell>
                        {visFargekategori && (
                            <Table.ColumnHeader
                                sortable
                                sortKey={Sorteringsfelt.FARGEKATEGORI}
                                title="Fargekategori-sortering"
                                aria-label="Fargekategori"
                                className="portefoljetabell__ikoncelle"
                            >
                                <FargekategoriIkonTomtBokmerke aria-hidden />
                            </Table.ColumnHeader>
                        )}
                        {erMinOversikt && (
                            <Table.ColumnHeader
                                sortable
                                sortKey={Sorteringsfelt.HUSKELAPP}
                                title="Huskelapp-sortering"
                                aria-label="Huskelapp"
                                className="portefoljetabell__ikoncelle"
                            >
                                <HuskelappIkon aria-hidden />
                            </Table.ColumnHeader>
                        )}
                        {synligeKolonner.map(kolonne => (
                            <Table.ColumnHeader
                                key={kolonne.id}
                                align={kolonne.justering}
                                sortable={!!kolonne.sorteringsfelt}
                                sortKey={kolonne.sorteringsfelt}
                                title={kolonne.beskrivelse}
                                data-testid={`sorteringheader_${kolonne.id}`}
                                textSize="small"
                            >
                                {kolonne.tittel}
                            </Table.ColumnHeader>
                        ))}
                        <Table.HeaderCell aria-label="Etiketter" />
                        {erMinOversikt && <Table.HeaderCell aria-label="Vis huskelapp" />}
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {enhetId &&
                        brukerModell.map(brukerModellFelt => (
                            <PortefoljeTabellRad
                                key={brukerModellFelt.fnr || brukerModellFelt.guid}
                                brukerModellFelt={brukerModellFelt}
                                enhetId={enhetId}
                                synligeKolonner={synligeKolonner}
                                kontekst={kontekst}
                                settMarkert={settMarkert}
                                varForrigeBruker={forrigeBruker === brukerModellFelt.fnr}
                                visFargekategori={visFargekategori}
                                erMinOversikt={erMinOversikt}
                            />
                        ))}
                </Table.Body>
            </Table>
        </Innholdslaster>
    );
}
