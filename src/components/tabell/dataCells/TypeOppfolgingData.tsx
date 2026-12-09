import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {hentSisteOppfolging} from '../../../utils/siste-oppfolging-utils';
import {TekstDataCellType} from '../dataCellTypes/TekstDataCellType';
import {DataCellProps} from './DataCellProps';

export const TypeOppfolgingData = ({bruker, valgteKolonner}: DataCellProps) => (
    <TekstDataCellType
        tekst={hentSisteOppfolging(bruker.sisteOppfolging)?.type ?? '-'}
        skalVises={valgteKolonner.includes(Kolonne.TYPE_OPPFOLGING)}
        className="col col-xs-2"
    />
);
