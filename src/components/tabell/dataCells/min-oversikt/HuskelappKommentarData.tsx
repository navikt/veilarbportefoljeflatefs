import {Kolonne} from '../../../../ducks/ui/valgte-kolonner';
import {TekstDataCellType} from '../../dataCellTypes/TekstDataCellType';
import {DataCellProps} from '../DataCellProps';
import {huskelappForhandsvisning} from '../../../../portefoljetabell/celleverdier';

export const HuskelappKommentarData = ({bruker, valgteKolonner}: DataCellProps) => (
    <TekstDataCellType
        tekst={huskelappForhandsvisning(bruker.huskelapp?.kommentar)}
        skalVises={valgteKolonner.includes(Kolonne.HUSKELAPP_KOMMENTAR)}
        className="col col-xs-2"
    />
);
