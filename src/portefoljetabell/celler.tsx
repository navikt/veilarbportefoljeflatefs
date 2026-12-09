import {MouseEvent, ReactNode, useEffect, useRef, useState} from 'react';
import {BodyShort, CopyButton, Link, Tag, Tooltip} from '@navikt/ds-react';
import {XMarkOctagonIcon} from '@navikt/aksel-icons';
import {BrukerModell} from '../typer/bruker-modell';
import {VeilederModell} from '../typer/enhet-og-veiledere-modeller';
import {hendelserLabels} from '../filtrering/filter-konstanter';
import {getVeilarbpersonflateUrl} from '../utils/url-utils';
import {oppdaterBrukerIKontekstOgNavigerTilLenke, vedKlikkUtenfor} from '../utils/utils';
import {settBrukerIKontekst} from '../middleware/api';
import {KnappOgPopover} from '../components/knapp-og-popover';
import {settSammenNavn, veilederNavn} from './celleverdier';

interface BrukerProps {
    bruker: BrukerModell;
}

interface BrukerMedEnhetProps extends BrukerProps {
    enhetId: string;
}

interface KontekstLenkeProps {
    fnr: string;
    href: string;
    children: ReactNode;
}

const lagreScrollPosisjon = () => {
    localStorage.setItem('xScrollPos', window.scrollX.toString());
    localStorage.setItem('yScrollPos', window.scrollY.toString());
};

/** Setter brukeren i kontekst før navigering, slik at fødselsnummeret ikke havner i URL-en. */
export function KontekstLenke({fnr, href, children}: KontekstLenkeProps) {
    const [harFeil, setHarFeil] = useState(false);
    const feilmeldingRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!harFeil) {
            return;
        }
        const lukkVedKlikkUtenfor = (e: globalThis.MouseEvent) =>
            vedKlikkUtenfor([feilmeldingRef], e.target as Node, () => setHarFeil(false));
        document.addEventListener('mousedown', lukkVedKlikkUtenfor);
        return () => document.removeEventListener('mousedown', lukkVedKlikkUtenfor);
    }, [harFeil]);

    const naviger = (nyFane: boolean) => {
        lagreScrollPosisjon();
        setHarFeil(false);
        oppdaterBrukerIKontekstOgNavigerTilLenke(fnr, href, nyFane).catch(() => setHarFeil(true));
    };

    const handterKlikk = (e: MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        naviger(e.ctrlKey || e.metaKey || e.shiftKey);
    };

    const handterMidtklikk = (e: MouseEvent<HTMLAnchorElement>) => {
        if (e.button !== 1) {
            return;
        }
        e.preventDefault();
        naviger(true);
    };

    const handterHoyreklikk = () => {
        settBrukerIKontekst(fnr).catch(() => setHarFeil(true));
    };

    return (
        <>
            <Link href={href} onClick={handterKlikk} onAuxClick={handterMidtklikk} onContextMenu={handterHoyreklikk}>
                {children}
            </Link>
            {harFeil && (
                <KnappOgPopover
                    ikon={<XMarkOctagonIcon />}
                    knappTekst="Feil i baksystem"
                    popoverInnhold={
                        <>
                            Fikk ikke kontakt med baksystemet. <br /> Prøv å åpne aktivitetsplanen og søk opp personen.
                        </>
                    }
                    innerRef={feilmeldingRef}
                />
            )}
        </>
    );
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
