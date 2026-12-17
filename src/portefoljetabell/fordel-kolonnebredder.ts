import {PortefoljeKolonne} from './kolonner';

const VALGKOLONNE_BREDDE_PX = 50;
const TABELLKANT_PX = 1;
const MIN_KOLONNEBREDDE = 40;
const MAKS_KOLONNEBREDDE = 230;
const BUFFERKOLONNE_ID = 'etiketter';

/**
 * Fordeler tilgjengelig bredde på kolonnene slik at tabellen alltid fyller containeren.
 * Kolonner med fast standardbredde (ikonkolonner) beholder bredden sin. De andre kolonnene deler resten likt,
 * innenfor minimums- og maksbredden sin (resizeMin og resizeMax).
 */
export function fordelKolonnebredder(kolonner: PortefoljeKolonne[], tilgjengeligBreddePx: number): PortefoljeKolonne[] {
    const minBreddeFor = (kolonne: PortefoljeKolonne): number => kolonne.width?.resizeMin ?? MIN_KOLONNEBREDDE;
    const maksBreddeFor = (kolonne: PortefoljeKolonne): number =>
        kolonne.id === BUFFERKOLONNE_ID
            ? Infinity
            : Math.max(minBreddeFor(kolonne), kolonne.width?.resizeMax ?? MAKS_KOLONNEBREDDE);
    const utenEndringAvBredde = (kolonne: PortefoljeKolonne, bredde?: number): PortefoljeKolonne => ({
        ...kolonne,
        width: {
            ...kolonne.width,
            ...(bredde !== undefined && {defaultValue: undefined, value: bredde}),
            resizable: false
        }
    });

    if (tilgjengeligBreddePx <= 0) {
        return kolonner.map(kolonne => utenEndringAvBredde(kolonne));
    }

    const erFast = (kolonne: PortefoljeKolonne) =>
        kolonne.width?.value !== undefined || kolonne.width?.defaultValue !== undefined;
    const faste = kolonner.filter(erFast);
    const elastiske = kolonner.filter(kolonne => !erFast(kolonne));

    const rotFontstorrelse = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const tilgjengeligBredde = ((tilgjengeligBreddePx - VALGKOLONNE_BREDDE_PX - TABELLKANT_PX) * 16) / rotFontstorrelse;

    const bredder: Record<string, number> = {};
    faste.forEach(kolonne => {
        const bredde = kolonne.width?.value ?? kolonne.width?.defaultValue;
        bredder[kolonne.id] = typeof bredde === 'number' ? bredde : MIN_KOLONNEBREDDE;
    });

    // Kolonner som ville blitt smalere enn minimumsbredden eller bredere enn maksbredden låses til grensen,
    // resten deler det som er igjen. Bufferkolonna (etiketter) har ingen maksbredde og tar overskuddet.
    let aktive = elastiske;
    let ledigBredde = tilgjengeligBredde - faste.reduce((sum, kolonne) => sum + bredder[kolonne.id], 0);
    let fellesBredde = 0;
    while (aktive.length > 0) {
        fellesBredde = Math.max(0, Math.floor(ledigBredde / aktive.length));
        const forSmale = aktive.filter(kolonne => minBreddeFor(kolonne) > fellesBredde);
        const forBrede = aktive.filter(kolonne => maksBreddeFor(kolonne) < fellesBredde);
        const grense = forSmale.length > 0 ? minBreddeFor : maksBreddeFor;
        const laste = forSmale.length > 0 ? forSmale : forBrede;
        if (laste.length === 0) {
            break;
        }
        laste.forEach(kolonne => {
            bredder[kolonne.id] = grense(kolonne);
            ledigBredde -= grense(kolonne);
        });
        aktive = aktive.filter(kolonne => !laste.includes(kolonne));
    }
    aktive.forEach(kolonne => {
        bredder[kolonne.id] = fellesBredde;
    });

    // Når alle kolonnene har nådd maksbredden og det ikke finnes noen bufferkolonne, deles overskuddet likt
    if (aktive.length === 0 && ledigBredde > 0 && elastiske.length > 0) {
        const ekstra = Math.floor(ledigBredde / elastiske.length);
        elastiske.forEach(kolonne => {
            bredder[kolonne.id] += ekstra;
        });
    }

    const brukteBredde = kolonner.reduce((sum, kolonne) => sum + bredder[kolonne.id], 0);
    const restkolonne = elastiske.find(kolonne => kolonne.id === BUFFERKOLONNE_ID) ?? elastiske.at(-1);
    if (restkolonne && brukteBredde < tilgjengeligBredde) {
        bredder[restkolonne.id] += Math.floor(tilgjengeligBredde - brukteBredde);
    }

    return kolonner.map(kolonne => utenEndringAvBredde(kolonne, bredder[kolonne.id]));
}
