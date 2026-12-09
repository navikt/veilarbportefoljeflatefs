import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {TekstDataCellType} from '../dataCellTypes/TekstDataCellType';
import {DataCellProps} from './DataCellProps';
import {barnUnder18AarTekst} from '../../../portefoljetabell/data-celler/dataCelleUtils';

export const BarnUnder18AarData = ({bruker, valgteKolonner}: DataCellProps) => (
    <TekstDataCellType
        tekst={barnUnder18AarTekst(bruker.barnUnder18AarData)}
        skalVises={valgteKolonner.includes(Kolonne.BARN_UNDER_18_AAR)}
        className="col col-xs-2"
    />
);
