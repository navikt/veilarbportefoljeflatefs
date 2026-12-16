import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {OversiktType} from '../ducks/ui/valgte-kolonner';
import {skalViseFargekategoriKolonne} from '../ducks/ui/valgte-kolonner-selectors';
import {AppState} from '../reducer';
import {usePortefoljeSelector} from '../hooks/redux/use-portefolje-selector';
import {useBrukerIKontekstSelector} from '../hooks/redux/use-bruker-i-kontekst-selector';
import {useGeografiskbostedSelector} from '../hooks/redux/use-geografiskbosted-selector';
import {useTolkbehovSelector} from '../hooks/redux/use-tolkbehovspraak-selector';
import {hentKolonner} from './kolonner';

export function useKolonner(oversiktType: OversiktType) {
    const {filtervalg, enhetId, valgteKolonner} = usePortefoljeSelector(oversiktType);
    const veiledere = useSelector((state: AppState) => state.veiledere.data.veilederListe);
    const geografiskBosted = useGeografiskbostedSelector();
    const tolkbehovSpraak = useTolkbehovSelector();
    const forrigeBruker = useBrukerIKontekstSelector();

    const erMinOversikt = oversiktType === OversiktType.minOversikt;
    const visFargekategori = erMinOversikt || skalViseFargekategoriKolonne(filtervalg, oversiktType);

    return useMemo(
        () =>
            hentKolonner({
                filtervalg,
                enhetId: enhetId ?? '',
                valgteKolonner: valgteKolonner.valgte,
                geografiskBosted,
                tolkbehovSpraak,
                veiledere,
                erMinOversikt,
                visFargekategori,
                forrigeBruker
            }),
        [
            filtervalg,
            enhetId,
            valgteKolonner.valgte,
            geografiskBosted,
            tolkbehovSpraak,
            veiledere,
            erMinOversikt,
            visFargekategori,
            forrigeBruker
        ]
    );
}
