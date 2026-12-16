import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {DataCellProps} from './DataCellProps';
import {TekstDataCellType} from '../dataCellTypes/TekstDataCellType';
import {aapArenaVurderingsfrist} from '../../../portefoljetabell/data-celler/dataCelleUtils';

export const AapArenaVurderingsfristData = ({bruker, valgteKolonner}: DataCellProps) => (
    <TekstDataCellType
        className="col col-xs-2"
        skalVises={valgteKolonner.includes(Kolonne.YTELSE_ARENA_VURDERINGSFRIST_AAP)}
        tekst={aapArenaVurderingsfrist(bruker) || '–'}
    />
);
