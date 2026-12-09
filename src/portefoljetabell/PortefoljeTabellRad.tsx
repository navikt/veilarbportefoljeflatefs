import {ReactNode, useLayoutEffect, useState} from 'react';
import classNames from 'classnames';
import {Checkbox, Table, Tag} from '@navikt/ds-react';
import {BrukerModell} from '../typer/bruker-modell';
import {Etiketter} from '../components/tabell/etiketter';
import {FargekategoriTabellradKnapp} from '../components/fargekategori/fargekategori-tabellrad-knapp';
import {HuskelappIkonInngang} from '../minoversikt/huskelapp/HuskelappIkonInngang';
import {HuskelappPanelvisning} from '../minoversikt/huskelapp/panelvisning/HuskelappPanelvisning';
import {hentHuskelappForBruker} from '../ducks/portefolje';
import {nullstillBrukerfeil} from '../ducks/brukerfeilmelding';
import {useAppDispatch} from '../hooks/redux/use-app-dispatch';
import {KolonneKontekst, SynligKolonne} from './kolonner';

interface Props {
    bruker: BrukerModell;
    enhetId: string;
    kolonner: SynligKolonne[];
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
    bruker,
    enhetId,
    kolonner,
    kontekst,
    settMarkert,
    varForrigeBruker,
    visFargekategori,
    erMinOversikt
}: Props) {
    const dispatch = useAppDispatch();
    const [huskelappApen, setHuskelappApen] = useState(false);
    const visHuskelappPanel = huskelappApen && !!bruker.huskelapp;

    useLayoutEffect(() => {
        if (varForrigeBruker) {
            scrollTilForrigePosisjon();
        }
    }, [varForrigeBruker]);

    const handterHuskelappApen = (apen: boolean) => {
        setHuskelappApen(apen);
        if (apen) {
            dispatch(hentHuskelappForBruker(bruker.fnr, enhetId));
        }
    };

    const celler: ReactNode = (
        <>
            <Table.DataCell className="portefoljetabell__checkbokscelle">
                <Checkbox
                    checked={bruker.markert}
                    data-testid="portefoljetabell_brukerliste-checkbox"
                    disabled={bruker.fnr === ''}
                    hideLabel
                    onChange={() => {
                        settMarkert(bruker.fnr, !bruker.markert);
                        dispatch(nullstillBrukerfeil());
                    }}
                    size="small"
                >
                    Velg bruker {bruker.etternavn}, {bruker.fornavn}
                </Checkbox>
            </Table.DataCell>
            {visFargekategori && (
                <Table.DataCell className="portefoljetabell__ikoncelle">
                    {bruker.fnr && <FargekategoriTabellradKnapp bruker={bruker} readOnly={!erMinOversikt} />}
                </Table.DataCell>
            )}
            {erMinOversikt && (
                <Table.DataCell className="portefoljetabell__ikoncelle">
                    {bruker.fnr && <HuskelappIkonInngang bruker={bruker} />}
                </Table.DataCell>
            )}
            {kolonner.map(kolonne => (
                <Table.DataCell key={kolonne.id} align={kolonne.justering} textSize="small">
                    {kolonne.celle(bruker, kontekst)}
                </Table.DataCell>
            ))}
            <Table.DataCell>
                <div className="portefoljetabell__etiketter">
                    <Etiketter bruker={bruker} />
                    {erMinOversikt && bruker.etiketter.nyForVeileder && (
                        <Tag data-color="info" className="tabell-etikett" variant="outline" size="small">
                            Ny bruker
                        </Tag>
                    )}
                </div>
            </Table.DataCell>
        </>
    );

    const className = classNames({'portefoljetabell__rad--forrige-bruker': varForrigeBruker});

    if (erMinOversikt) {
        return (
            <Table.ExpandableRow
                className={className}
                selected={bruker.markert}
                togglePlacement="right"
                expansionDisabled={!bruker.huskelapp}
                open={visHuskelappPanel}
                onOpenChange={handterHuskelappApen}
                content={bruker.huskelapp && <HuskelappPanelvisning huskelapp={bruker.huskelapp} bruker={bruker} />}
            >
                {celler}
            </Table.ExpandableRow>
        );
    }

    return (
        <Table.Row className={className} selected={bruker.markert}>
            {celler}
        </Table.Row>
    );
}
