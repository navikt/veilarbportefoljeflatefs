import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {hentSisteOppfolging} from '../../../utils/siste-oppfolging-utils';
import {DatoDataCellType} from '../dataCellTypes/DatoDataCellType';
import {DataCellProps} from './DataCellProps';

export const SisteOppfolgingData = ({bruker, valgteKolonner}: DataCellProps) => (
    <DatoDataCellType
        dato={hentSisteOppfolging(bruker.sisteOppfolging)?.dato}
        skalVises={valgteKolonner.includes(Kolonne.SISTE_OPPFOLGING)}
        className="col col-xs-2"
    />
);
