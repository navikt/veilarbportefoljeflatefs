import {HeaderCellProps} from './HeaderCellProps';
import {SorteringHeader} from '../sortering-header';
import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {Sorteringsfelt} from '../../../typer/kolonnesortering';

export const SisteOppfolgingHeader = ({gjeldendeSorteringsfelt, valgteKolonner, rekkefolge, onClick}: HeaderCellProps) => (
    <SorteringHeader
        skalVises={valgteKolonner.includes(Kolonne.SISTE_OPPFOLGING)}
        sortering={Sorteringsfelt.SISTE_OPPFOLGING}
        erValgt={gjeldendeSorteringsfelt === Sorteringsfelt.SISTE_OPPFOLGING}
        rekkefolge={rekkefolge}
        onClick={onClick}
        tekst="Siste oppfølging"
        title="Dato for siste kontakt med NAV"
        headerTestId="sorteringheader_siste-oppfolging"
        className="col col-xs-2"
    />
);