import {PortefoljeKolonne} from './kolonner';

const STANDARDBREDDE = 140;
const VALGKOLONNE_BREDDE = 50;
const TABELLKANT_PX = 1;
const BUFFERKOLONNE_ID = 'etiketter';

const somTall = (verdi?: number | string) => (typeof verdi === 'number' ? verdi : undefined);

/**
 * Når kolonnene til sammen er smalere enn tabellcontaineren, fyller bufferkolonna (etiketter) opp resten.
 * Ellers beholder alle kolonnene breddene sine, og tabellen scroller horisontalt.
 */
export function fyllTilgjengeligBredde(
    kolonner: PortefoljeKolonne[],
    tilgjengeligBreddePx: number,
    endredeBredder: Record<string, number>,
    settBredde: (id: string, bredde: number) => void
): PortefoljeKolonne[] {
    const breddeFor = (kolonne: PortefoljeKolonne) =>
        endredeBredder[kolonne.id] ??
        somTall(kolonne.width?.value) ??
        somTall(kolonne.width?.defaultValue) ??
        STANDARDBREDDE;

    const bufferkolonne =
        kolonner.find(kolonne => kolonne.id === BUFFERKOLONNE_ID) ??
        kolonner.findLast(kolonne => kolonne.width?.resizable !== false);

    const rotFontstorrelse = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const tilgjengeligBredde = ((tilgjengeligBreddePx - TABELLKANT_PX) * 16) / rotFontstorrelse;
    const andreKolonnerBredde = kolonner
        .filter(kolonne => kolonne !== bufferkolonne)
        .reduce((sum, kolonne) => sum + breddeFor(kolonne), VALGKOLONNE_BREDDE);

    return kolonner.map(kolonne => ({
        ...kolonne,
        width: {
            ...kolonne.width,
            defaultValue: undefined,
            value:
                kolonne === bufferkolonne
                    ? Math.max(breddeFor(kolonne), Math.floor(tilgjengeligBredde - andreKolonnerBredde))
                    : breddeFor(kolonne),
            onChange: (bredde: number) => settBredde(kolonne.id, bredde)
        }
    }));
}
