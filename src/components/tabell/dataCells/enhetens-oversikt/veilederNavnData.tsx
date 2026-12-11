import {useSelector} from 'react-redux';
import {BodyShort, Tag} from '@navikt/ds-react';
import {AppState} from '../../../../reducer';
import {Kolonne} from '../../../../ducks/ui/valgte-kolonner';
import {DataCellProps} from '../DataCellProps';
import {veilederNavn} from '../../../../portefoljetabell/data-celler/dataCelleUtils';

export function VeilederNavnData({bruker, valgteKolonner}: DataCellProps) {
    const veiledere = useSelector((state: AppState) => state.veiledere);

    const skalVises = valgteKolonner.includes(Kolonne.VEILEDER);
    if (!skalVises) {
        return null;
    }

    const navn = veilederNavn(veiledere.data.veilederListe, bruker);

    const ufordeltBrukerEtikett = (
        <Tag
            data-color="info"
            className="tabell-etikett"
            size="small"
            variant="outline"
            hidden={!bruker.etiketter.nyForEnhet}
        >
            Ufordelt bruker
        </Tag>
    );

    return (
        <div className="col col-xs-2 ord-brekk">
            <BodyShort size="small">{bruker.etiketter.nyForEnhet ? ufordeltBrukerEtikett : navn}</BodyShort>
        </div>
    );
}
