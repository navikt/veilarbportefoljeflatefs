import {BrukerModell} from '../../../typer/bruker-modell';
import {oppdaterBrukerIKontekstOgNavigerTilLenke} from '../../../utils/utils';
import {getVeilarbpersonflateUrl} from '../../../utils/url-utils';
import {AksjonKnappMedPopoverFeilmelding} from '../../aksjon-knapp-med-popover-feilmelding/aksjon-knapp-med-popover-feilmelding';
import {BodyShort} from '@navikt/ds-react';
import {settSammenNavn} from '../../../portefoljetabell/data-celler/dataCelleUtils';

interface Props {
    bruker: BrukerModell;
    enhetId: string;
}

export const NavnData = ({bruker, enhetId}: Props) => {
    const navn = settSammenNavn(bruker);

    const handterKlikk = () =>
        oppdaterBrukerIKontekstOgNavigerTilLenke(bruker.fnr, getVeilarbpersonflateUrl(null, enhetId));

    const handterKlikkNyFane = () =>
        oppdaterBrukerIKontekstOgNavigerTilLenke(bruker.fnr, getVeilarbpersonflateUrl(null, enhetId), true);

    return (
        <div className="col col-xs-2">
            {navn && (
                <AksjonKnappMedPopoverFeilmelding
                    klikkAksjon={handterKlikk}
                    ctrlklikkAksjon={handterKlikkNyFane}
                    knappStil="juster-tekst-venstre knapp-uten-padding"
                    knappTekst={navn}
                />
            )}
            {!navn && <BodyShort size={'small'}>Ikke tilgang til bruker</BodyShort>}
        </div>
    );
};
