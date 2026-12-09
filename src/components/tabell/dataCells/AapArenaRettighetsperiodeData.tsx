import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {DataCellMedInnholdBasertPaFiltervalgProps} from './DataCellProps';
import {UkeDataCellType} from '../dataCellTypes/UkeDataCellType';
import {aapArenaRettighetsperiodeUker} from '../../../portefoljetabell/data-celler/dataCelleUtils';

export const AapArenaRettighetsperiodeData = ({
    bruker,
    valgteKolonner,
    filtervalg
}: DataCellMedInnholdBasertPaFiltervalgProps) => (
    <UkeDataCellType
        className="col col-xs-2"
        ukerIgjen={aapArenaRettighetsperiodeUker(bruker, filtervalg)}
        minVal={2}
        skalVises={valgteKolonner.includes(Kolonne.YTELSE_ARENA_RETTIGHETSPERIODE_AAP)}
    />
);
