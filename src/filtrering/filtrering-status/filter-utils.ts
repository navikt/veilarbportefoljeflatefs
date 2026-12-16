import {Tiltak} from '../../ducks/enhettiltak';
import {OversiktType} from '../../ducks/ui/valgte-kolonner';
import {OrNothing} from '../../utils/types/types';
import {HAR_HATT_OPPFOLGING, HAR_IKKE_HATT_OPPFOLGING, MINE_FARGEKATEGORIER} from '../filter-konstanter';

export const erOppfolgingsvalg = (filter: string) =>
    filter === HAR_HATT_OPPFOLGING || filter === HAR_IKKE_HATT_OPPFOLGING;

export type Oppfolgingsoversikt = OversiktType.minOversikt | OversiktType.enhetensOversikt;

export function stotterSisteOppfolging(oversikt?: OversiktType): oversikt is Oppfolgingsoversikt {
    return oversikt === OversiktType.minOversikt || oversikt === OversiktType.enhetensOversikt;
}

export const CHECKBOX_FILTER = [
    'UFORDELTE_BRUKERE',
    'NYE_BRUKERE_FOR_VEILEDER',
    MINE_FARGEKATEGORIER,
    HAR_HATT_OPPFOLGING,
    HAR_IKKE_HATT_OPPFOLGING
];

export function leggTilFerdigFilter(filterListe: string[], filter: string): string[] {
    if (erOppfolgingsvalg(filter)) {
        return [...filterListe.filter(valg => !erOppfolgingsvalg(valg)), filter];
    } else if (CHECKBOX_FILTER.includes(filter)) {
        return [...filterListe, filter];
    } else if (!filterListe.includes(filter)) {
        const checkboxFilter = filterListe.filter(valgtfilter => CHECKBOX_FILTER.includes(valgtfilter));
        return [...checkboxFilter, filter];
    }
    return [...filterListe.filter(erOppfolgingsvalg), filter];
}

export function fjernFerdigfilter(valgtFilterList: string[], removeFilter: string): string[] {
    return valgtFilterList.filter(filter => filter !== removeFilter);
}

export function sortTiltak(tiltak: OrNothing<Tiltak>): OrNothing<Tiltak> {
    return (
        tiltak &&
        Object.entries(tiltak)
            .sort((a, b) => a[1].localeCompare(b[1]))
            .reduce((acc, curr) => ({...acc, [curr[0]]: curr[1]}), {} as Tiltak)
    );
}
