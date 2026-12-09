import {hentSynligeKolonner} from './kolonner';
import {Kolonne} from '../ducks/ui/valgte-kolonner';
import {initialState} from '../ducks/filtrering';
import {Filtervalg, FiltervalgModell} from '../typer/filtervalg-modell';
import {CV_KAN_DELES_STILLING_FRA_NAV, KANDIDAT_FOR_UTMELDING} from '../filtrering/filter-konstanter';
import {Sorteringsfelt} from '../typer/kolonnesortering';

const medFerdigfilter = (...ferdigfilter: string[]): FiltervalgModell => ({
    ...initialState,
    [Filtervalg.ferdigfilterListe]: ferdigfilter
});

const ider = (valgte: Kolonne[], filtervalg: FiltervalgModell = initialState) =>
    hentSynligeKolonner(valgte, filtervalg).map(kolonne => kolonne.id);

describe('hentSynligeKolonner', () => {
    it('viser alltid navn og fødselsnummer', () => {
        expect(ider([])).toEqual(['navn', 'fnr']);
    });

    it('viser bare valgte kolonner, i registerets rekkefølge', () => {
        expect(ider([Kolonne.NAVIDENT, Kolonne.OPPFOLGING_STARTET, Kolonne.VEILEDER])).toEqual([
            'navn',
            'fnr',
            'oppfolging-startet',
            'veileder',
            'navident'
        ]);
    });

    it('skjuler dato-frist-kolonnen uten relevant ferdigfilter', () => {
        expect(ider([Kolonne.FILTERHENDELSE_DATO_FRIST])).not.toContain('filterhendelse-dato-frist');
        expect(ider([Kolonne.FILTERHENDELSE_DATO_FRIST], medFerdigfilter(CV_KAN_DELES_STILLING_FRA_NAV))).toContain(
            'filterhendelse-dato-frist'
        );
    });

    it('bruker filteravhengig tittel og sortering', () => {
        const utenFilter = hentSynligeKolonner([Kolonne.FILTERHENDELSE_LENKE], initialState).find(
            kolonne => kolonne.id === 'filterhendelse-lenke'
        );
        const medFilter = hentSynligeKolonner(
            [Kolonne.FILTERHENDELSE_LENKE],
            medFerdigfilter(KANDIDAT_FOR_UTMELDING)
        ).find(kolonne => kolonne.id === 'filterhendelse-lenke');

        expect(utenFilter?.tittel).toBe('Hendelse');
        expect(utenFilter?.sorteringsfelt).toBeUndefined();
        expect(medFilter?.tittel).toBe('Årsak til avslutning');
        expect(medFilter?.sorteringsfelt).toBe(Sorteringsfelt.FILTERHENDELSE_BESKRIVELSE_ENUM);
    });
});
