import {ReactNode, useLayoutEffect, useState} from 'react';
import classNames from 'classnames';
import {Checkbox, Table} from '@navikt/ds-react';
import {BrukerModell} from '../../typer/bruker-modell';
import {Etiketter} from '../../components/tabell/etiketter';
import {FargekategoriTabellradKnapp} from '../../components/fargekategori/fargekategori-tabellrad-knapp';
import {HuskelappIkonInngang} from '../../minoversikt/huskelapp/HuskelappIkonInngang';
import {HuskelappPanelvisning} from '../../minoversikt/huskelapp/panelvisning/HuskelappPanelvisning';
import {hentHuskelappForBruker} from '../../ducks/portefolje';
import {nullstillBrukerfeil} from '../../ducks/brukerfeilmelding';
import {useAppDispatch} from '../../hooks/redux/use-app-dispatch';
import {KolonneKontekst, SynligKolonne} from '../kolonner';

interface Props {
    brukerModellFelt: BrukerModell;
    enhetId: string;
    synligeKolonner: SynligKolonne[];
    kontekst: KolonneKontekst;
    settMarkert: (fnr: string, markert: boolean) => void;
    varForrigeBruker: boolean;
    visFargekategori: boolean;
    erMinOversikt: boolean;
}

const scrollTilForrigePosisjon = () => {
    const xPos = parseInt(localStorage.getItem('xScrollPos') ?? '0');
    const yPos = parseInt(localStorage.getItem('yScrollPos') ?? '0');
    window.scrollTo(xPos, yPos);
};

export function PortefoljeTabellRad({
    brukerModellFelt,
    enhetId,
    synligeKolonner,
    kontekst,
    settMarkert,
    varForrigeBruker,
    visFargekategori,
    erMinOversikt
}: Props) {
    const dispatch = useAppDispatch();
    const [huskelappApen, setHuskelappApen] = useState(false);
    const visHuskelappPanel = huskelappApen && !!brukerModellFelt.huskelapp;

    useLayoutEffect(() => {
        if (varForrigeBruker) {
            scrollTilForrigePosisjon();
        }
    }, [varForrigeBruker]);

    const handterHuskelappApen = (apen: boolean) => {
        setHuskelappApen(apen);
        if (apen) {
            dispatch(hentHuskelappForBruker(brukerModellFelt.fnr, enhetId));
        }
    };

    const celler: ReactNode = (
        <>
            <Table.DataCell className="portefoljetabell__checkbokscelle">
                <Checkbox
                    checked={brukerModellFelt.markert}
                    data-testid="portefoljetabell_brukerliste-checkbox"
                    disabled={brukerModellFelt.fnr === ''}
                    hideLabel
                    onChange={() => {
                        settMarkert(brukerModellFelt.fnr, !brukerModellFelt.markert);
                        dispatch(nullstillBrukerfeil());
                    }}
                    size="small"
                >
                    Velg bruker {brukerModellFelt.etternavn}, {brukerModellFelt.fornavn}
                </Checkbox>
            </Table.DataCell>
            {visFargekategori && (
                <Table.DataCell className="portefoljetabell__ikoncelle">
                    {brukerModellFelt.fnr && (
                        <FargekategoriTabellradKnapp bruker={brukerModellFelt} readOnly={!erMinOversikt} />
                    )}
                </Table.DataCell>
            )}
            {erMinOversikt && (
                <Table.DataCell className="portefoljetabell__ikoncelle">
                    {brukerModellFelt.fnr && <HuskelappIkonInngang bruker={brukerModellFelt} />}
                </Table.DataCell>
            )}
            {synligeKolonner.map(kolonne => (
                <Table.DataCell key={kolonne.id} align={kolonne.justering} textSize="small">
                    {kolonne.celle(brukerModellFelt, kontekst)}
                </Table.DataCell>
            ))}
            <Table.DataCell>
                <div className="portefoljetabell__etiketter">
                    <Etiketter bruker={brukerModellFelt} visNyBruker={erMinOversikt} />
                </div>
            </Table.DataCell>
        </>
    );

    const className = classNames({'portefoljetabell__rad--forrige-bruker': varForrigeBruker});

    if (erMinOversikt) {
        return (
            <Table.ExpandableRow
                className={className}
                selected={brukerModellFelt.markert}
                togglePlacement="right"
                expansionDisabled={!brukerModellFelt.huskelapp}
                open={visHuskelappPanel}
                onOpenChange={handterHuskelappApen}
                content={
                    brukerModellFelt.huskelapp && (
                        <HuskelappPanelvisning huskelapp={brukerModellFelt.huskelapp} bruker={brukerModellFelt} />
                    )
                }
            >
                {celler}
            </Table.ExpandableRow>
        );
    }

    return (
        <Table.Row className={className} selected={brukerModellFelt.markert}>
            {celler}
        </Table.Row>
    );
}
