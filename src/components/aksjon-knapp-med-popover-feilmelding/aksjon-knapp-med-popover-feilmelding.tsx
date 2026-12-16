import {MouseEvent, useRef, useState} from 'react';
import {KnappOgPopover} from '../knapp-og-popover';
import {useEventListener} from '../../hooks/use-event-listener';
import {vedKlikkUtenfor} from '../../utils/utils';
import {BodyShort, Button, Tooltip} from '@navikt/ds-react';
import {XMarkOctagonIcon} from '@navikt/aksel-icons';

type AksjonKnappMedPopoverFeilmeldingProps = {
    klikkAksjon: (...args) => Promise<void>;
    ctrlklikkAksjon?: (...args) => Promise<void>;
    knappStil?: string;
    knappTekst: string;
    tooltip?: string;
};

export const AksjonKnappMedPopoverFeilmelding = ({
    klikkAksjon,
    ctrlklikkAksjon,
    knappTekst,
    knappStil,
    tooltip
}: AksjonKnappMedPopoverFeilmeldingProps) => {
    const [lasterAksjon, setLasterAksjon] = useState(false);
    const [harFeilAksjon, setHarFeilAksjon] = useState(false);

    const knappOgPopoverRef = useRef<HTMLDivElement>(null);

    useEventListener('mousedown', e =>
        vedKlikkUtenfor([knappOgPopoverRef], e.target, () => {
            if (harFeilAksjon) {
                setHarFeilAksjon(false);
            }
        })
    );

    const setXYScrollPosition = () => {
        localStorage.setItem('xScrollPos', window.scrollX.toString());
        localStorage.setItem('yScrollPos', window.scrollY.toString());
    };

    const handterKlikkAksjon = async (e: MouseEvent<HTMLButtonElement>) => {
        setXYScrollPosition();
        setHarFeilAksjon(false);
        setLasterAksjon(true);

        try {
            if ((e.ctrlKey || e.metaKey) && ctrlklikkAksjon) {
                await ctrlklikkAksjon();
            } else {
                await klikkAksjon();
            }

            setHarFeilAksjon(false);
        } catch {
            setHarFeilAksjon(true);
        } finally {
            setLasterAksjon(false);
        }
    };

    const knapp = (
        <Button
            aria-label={knappTekst}
            className={knappStil}
            loading={lasterAksjon}
            onClick={handterKlikkAksjon}
            size="xsmall"
            variant="tertiary"
        >
            <BodyShort size="small">{knappTekst}</BodyShort>
        </Button>
    );

    return (
        <div>
            {tooltip ? <Tooltip content={tooltip}>{knapp}</Tooltip> : knapp}
            {harFeilAksjon && (
                <KnappOgPopover
                    ikon={<XMarkOctagonIcon />}
                    knappTekst="Feil i baksystem"
                    popoverInnhold={
                        <>
                            Fikk ikke kontakt med baksystemet. <br /> Prøv å åpne aktivitetsplanen og søk opp personen.
                        </>
                    }
                    innerRef={knappOgPopoverRef}
                />
            )}
        </div>
    );
};
