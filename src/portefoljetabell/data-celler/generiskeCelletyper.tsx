/**
 * Generelle celletyper for porteføljetabellen.
 */
import {MouseEvent, ReactNode, useEffect, useRef, useState} from 'react';
import {Link} from '@navikt/ds-react';
import {XMarkOctagonIcon} from '@navikt/aksel-icons';
import {Maybe} from '../../utils/types';
import {formaterTilNorskDateString} from '../../utils/dato-utils';
import {oppdaterBrukerIKontekstOgNavigerTilLenke, vedKlikkUtenfor} from '../../utils/utils';
import {settBrukerIKontekst} from '../../middleware/api';
import {KnappOgPopover} from '../../components/knapp-og-popover';

interface TekstCelleProps {
    tekst: Maybe<string>;
    tomTekst?: string;
}

export function TekstCelle({tekst, tomTekst = ''}: TekstCelleProps) {
    return <span className="ord-brekk">{tekst || tomTekst}</span>;
}

interface DatoCelleProps {
    dato: Maybe<string>;
    tomTekst?: string;
}

export function DatoCelle({dato, tomTekst = ''}: DatoCelleProps) {
    return <>{formaterTilNorskDateString(dato) ?? tomTekst}</>;
}

interface UkeCelleProps {
    ukerIgjen: Maybe<number>;
    minVal: number;
    tomTekst?: string;
}

export function UkeCelle({ukerIgjen, minVal, tomTekst = ''}: UkeCelleProps) {
    if (!ukerIgjen || ukerIgjen <= 0) {
        return <>{tomTekst}</>;
    }
    return <>{ukerIgjen < minVal ? `Under ${minVal} uker` : `${ukerIgjen} uker`}</>;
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
