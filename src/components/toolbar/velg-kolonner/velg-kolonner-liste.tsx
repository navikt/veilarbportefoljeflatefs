import {useSelector} from 'react-redux';
import {
    antallKolonnerForSkjermbredde,
    avvelgAlternativ,
    Kolonne,
    OversiktType,
    velgAlternativ
} from '../../../ducks/ui/valgte-kolonner';
import {selectMuligeAlternativer, selectValgteAlternativer} from '../../../ducks/ui/valgte-kolonner-selectors';
import {VelgKolonnerRad} from './velg-kolonner-rad';
import {AppState} from '../../../reducer';
import {useWindowWidth} from '../../../hooks/use-window-width';

import {useAppDispatch} from '../../../hooks/redux/use-app-dispatch';

interface ValgteKolonnerProps {
    oversiktType: OversiktType;
}

export function VelgKolonnerListe({oversiktType}: ValgteKolonnerProps) {
    const maksAntallKolonner = antallKolonnerForSkjermbredde(useWindowWidth()).maks;

    const valgteAlternativ = useSelector((state: AppState) => selectValgteAlternativer(state, oversiktType));
    const muligeAlternativer = useSelector((state: AppState) => selectMuligeAlternativer(state, oversiktType));
    const harNaddMaksAntallKolonner = valgteAlternativ.length >= maksAntallKolonner;

    const dispatch = useAppDispatch();

    const handleChange = (kolonne: Kolonne, checked: boolean) => {
        if (checked) {
            dispatch(velgAlternativ(kolonne, oversiktType));
        } else {
            dispatch(avvelgAlternativ(kolonne, oversiktType));
        }
    };

    const erValgt = (kolonne: Kolonne) => {
        return valgteAlternativ.indexOf(kolonne) > -1;
    };

    if (![OversiktType.minOversikt, OversiktType.enhetensOversikt].includes(oversiktType)) {
        return null;
    }

    return (
        <ul className="liste-uten-listepunkt">
            {muligeAlternativer.map(kolonne => (
                <VelgKolonnerRad
                    key={kolonne}
                    kolonne={kolonne}
                    valgt={erValgt(kolonne)}
                    disabled={harNaddMaksAntallKolonner && !erValgt(kolonne)}
                    onChange={handleChange}
                    oversiktType={oversiktType}
                />
            ))}
        </ul>
    );
}
