import {BodyShort, CopyButton, Tag, Tooltip} from '@navikt/ds-react';
import {BrukerModell} from '../../typer/bruker-modell';
import {VeilederModell} from '../../typer/enhet-og-veiledere-modeller';
import {hendelserLabels} from '../../filtrering/filter-konstanter';
import {getVeilarbpersonflateUrl} from '../../utils/url-utils';
import {settSammenNavn, veilederNavn} from './dataCelleUtils';
import {KontekstLenke} from './generiskeCelletyper';

/**
 * Celler i porteføljetabellen som trenger mer enn de generelle celletypene i generiskeCelletyper.tsx,
 * f eks lenker til bruker i kontekst, kopierbart fødselsnummer og veiledernavn.
 */

interface BrukerProps {
    bruker: BrukerModell;
}

interface BrukerMedEnhetProps extends BrukerProps {
    enhetId: string;
}

export function NavnCelle({bruker, enhetId}: BrukerMedEnhetProps) {
    const navn = settSammenNavn(bruker);
    if (!navn) {
        return 'Ikke tilgang til bruker';
    }

    return (
        <KontekstLenke fnr={bruker.fnr} href={getVeilarbpersonflateUrl(null, enhetId)}>
            {navn}
        </KontekstLenke>
    );
}

export function FnrCelle({bruker}: BrukerProps) {
    if (!bruker.fnr) {
        return <>Ikke tilgang</>;
    }

    return (
        <Tooltip
            describesChild // Gjer at innhaldet vert lese opp, ikkje berre tooltip-teksten
            content="Kopier fødselsnr"
            placement="right"
        >
            <CopyButton
                className="portefoljetabell__fnr"
                copyText={bruker.fnr}
                text={bruker.fnr}
                title="Fødselsnummer"
                size="xsmall"
                iconPosition="right"
            />
        </Tooltip>
    );
}

export function SisteEndringCelle({bruker, enhetId}: BrukerMedEnhetProps) {
    const kategori = bruker.sisteEndringAvBruker?.kategori
        ? hendelserLabels[bruker.sisteEndringAvBruker.kategori]
        : ' ';

    if (bruker.sisteEndringAvBruker?.aktivitetId === null) {
        return <BodyShort size="small">{kategori}</BodyShort>;
    }

    const href = getVeilarbpersonflateUrl(
        `/aktivitet/vis/${bruker.sisteEndringAvBruker?.aktivitetId}#visAktivitetsplanen`,
        enhetId
    );
    return (
        <KontekstLenke fnr={bruker.fnr} href={href}>
            {kategori}
        </KontekstLenke>
    );
}

interface HendelseLenkeCelleProps extends BrukerMedEnhetProps {
    lenke?: string;
    lenketekst?: string;
    erAbsoluttLenke?: boolean;
}

export function HendelseLenkeCelle({
    bruker,
    enhetId,
    lenke = '',
    lenketekst,
    erAbsoluttLenke
}: HendelseLenkeCelleProps) {
    return (
        <KontekstLenke fnr={bruker.fnr} href={erAbsoluttLenke ? lenke : getVeilarbpersonflateUrl(lenke, enhetId)}>
            {lenketekst || `${lenke.substring(0, 20)}...`}
        </KontekstLenke>
    );
}

export function VeilederNavnCelle({bruker, veiledere}: BrukerProps & {veiledere: VeilederModell[]}) {
    if (bruker.etiketter.nyForEnhet) {
        return (
            <Tag data-color="info" className="tabell-etikett" size="small" variant="outline">
                Ufordelt bruker
            </Tag>
        );
    }
    return <BodyShort size="small">{veilederNavn(veiledere, bruker)}</BodyShort>;
}
