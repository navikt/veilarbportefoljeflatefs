import {PortefoljeKolonne} from './kolonner';

const VALGKOLONNE_BREDDE_PX = 50;
const TABELLKANT_PX = 1;
const MIN_KOLONNEBREDDE = 40;
const BUFFERKOLONNE_ID = 'etiketter';

/**
 * Fordeler tilgjengelig bredde likt på kolonner uten fast bredde, slik at tabellen aldri blir bredere enn containeren.
 * Når en kolonne endres låses de andre kolonnene, og bufferkolonna (etiketter) tar opp differansen.
 */
export function fordelKolonnebredder(
    kolonner: PortefoljeKolonne[],
    tilgjengeligBreddePx: number,
    endredeBredder: Record<string, number>,
    settBredder: (bredder: Record<string, number>) => void
): PortefoljeKolonne[] {
    if (tilgjengeligBreddePx <= 0) {
        return kolonner;
    }

    const bufferkolonne =
        kolonner.find(kolonne => kolonne.id === BUFFERKOLONNE_ID) ??
        kolonner.findLast(kolonne => kolonne.width === undefined);

    const fastBreddeFor = (kolonne: PortefoljeKolonne): number | undefined =>
        kolonne === bufferkolonne
            ? undefined
            : (endredeBredder[kolonne.id] ?? kolonne.width?.value ?? kolonne.width?.defaultValue);

    const rotFontstorrelse = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const tilgjengeligBredde = ((tilgjengeligBreddePx - VALGKOLONNE_BREDDE_PX - TABELLKANT_PX) * 16) / rotFontstorrelse;
    const antallFleksible = kolonner.filter(kolonne => fastBreddeFor(kolonne) === undefined).length;

    // Krymper låste datakolonner proporsjonalt når det ikke er nok plass, f.eks. når filtermenyen åpnes
    const erSkalerbar = (kolonne: PortefoljeKolonne) =>
        kolonne.width === undefined && fastBreddeFor(kolonne) !== undefined;
    const summer = (filter: (kolonne: PortefoljeKolonne) => boolean) =>
        kolonner.filter(filter).reduce((sum, kolonne) => sum + (fastBreddeFor(kolonne) ?? 0), 0);
    const skalerbarBredde = summer(erSkalerbar);
    const ikkeSkalerbarBredde = summer(kolonne => !erSkalerbar(kolonne));
    const plassTilSkalerbare = tilgjengeligBredde - ikkeSkalerbarBredde - antallFleksible * MIN_KOLONNEBREDDE;
    const skalering = skalerbarBredde > plassTilSkalerbare ? Math.max(0, plassTilSkalerbare) / skalerbarBredde : 1;

    const visningsbreddeFor = (kolonne: PortefoljeKolonne): number | undefined => {
        const fast = fastBreddeFor(kolonne);
        return fast !== undefined && erSkalerbar(kolonne) ? Math.floor(fast * skalering) : fast;
    };

    const fastBredde = kolonner.reduce((sum, kolonne) => sum + (visningsbreddeFor(kolonne) ?? 0), 0);
    const fleksibelBredde =
        antallFleksible > 0 ? Math.max(0, Math.floor((tilgjengeligBredde - fastBredde) / antallFleksible)) : 0;

    const bredder = Object.fromEntries(
        kolonner.map(kolonne => [kolonne.id, visningsbreddeFor(kolonne) ?? fleksibelBredde])
    );
    const ledigIBuffer = bufferkolonne ? Math.max(0, bredder[bufferkolonne.id] - MIN_KOLONNEBREDDE) : 0;

    const settBredde = (id: string, bredde: number) => {
        const lasteBredder = Object.fromEntries(
            kolonner.filter(kolonne => kolonne !== bufferkolonne).map(kolonne => [kolonne.id, bredder[kolonne.id]])
        );
        settBredder({...lasteBredder, [id]: bredde});
    };

    return kolonner.map(kolonne => {
        const erBuffer = kolonne === bufferkolonne;
        return {
            ...kolonne,
            width: {
                ...kolonne.width,
                defaultValue: undefined,
                value: bredder[kolonne.id],
                resizable: !erBuffer && kolonne.width?.resizable !== false,
                resizeMin: MIN_KOLONNEBREDDE,
                resizeMax: Math.max(MIN_KOLONNEBREDDE, bredder[kolonne.id] + ledigIBuffer),
                onChange: (bredde: number) => settBredde(kolonne.id, bredde)
            }
        };
    });
}
