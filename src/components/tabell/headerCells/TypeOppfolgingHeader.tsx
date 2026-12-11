import {HeaderCellProps} from './HeaderCellProps';
import {SorteringHeader} from '../sortering-header';
import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {Sorteringsfelt} from '../../../typer/kolonnesortering';

export const TypeOppfolgingHeader = ({
    gjeldendeSorteringsfelt,
    valgteKolonner,
    rekkefolge,
    onClick
}: HeaderCellProps) => (
    <SorteringHeader
        skalVises={valgteKolonner.includes(Kolonne.TYPE_OPPFOLGING)}
        sortering={Sorteringsfelt.TYPE_OPPFOLGING}
        erValgt={gjeldendeSorteringsfelt === Sorteringsfelt.TYPE_OPPFOLGING}
        rekkefolge={rekkefolge}
        onClick={onClick}
        tekst="Type oppfølging"
        title="Hva var siste kontakt med NAV"
        headerTestId="sorteringheader_type-oppfolging"
        className="col col-xs-2"
    />
);
