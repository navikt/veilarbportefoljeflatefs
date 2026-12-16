import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {DataCellMedInnholdBasertPaFiltervalgProps} from './DataCellProps';
import {UkeDataCellType} from '../dataCellTypes/UkeDataCellType';
import {dagpengerArenaUkerIgjen} from '../../../portefoljetabell/data-celler/dataCelleUtils';

export const DagpengerArenaGjenstaendeUkerRettighetData = ({
    bruker,
    valgteKolonner,
    filtervalg
}: DataCellMedInnholdBasertPaFiltervalgProps) => (
    <UkeDataCellType
        className="col col-xs-2"
        ukerIgjen={dagpengerArenaUkerIgjen(bruker, filtervalg)}
        minVal={2}
        skalVises={valgteKolonner.includes(Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_RETTIGHET_DAGPENGER)}
    />
);
