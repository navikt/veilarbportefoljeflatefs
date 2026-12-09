import {Tag} from '@navikt/ds-react';
import {BrukerModell, Profileringsresultat} from '../../typer/bruker-modell';
import {hentSkjermetInfo} from '../../utils/dato-utils';

interface EtiketterProps {
    bruker: BrukerModell;
    visNyBruker?: boolean;
}

export const Etiketter = ({bruker, visNyBruker = false}: EtiketterProps) => {
    const skjermetInfo = hentSkjermetInfo(bruker.etiketter.skjermet, bruker.etiketter.skjermetTil);

    return (
        <>
            {bruker.etiketter.erDoed && (
                <Tag data-color="info" variant="outline" size="small" className="tabell-etikett etikett--doed">
                    Død
                </Tag>
            )}
            {bruker.etiketter.harSikkerhetstiltak && (
                <Tag data-color="warning" variant="outline" size="small" className="tabell-etikett">
                    Sikkerhetstiltak
                </Tag>
            )}
            {bruker.etiketter.adressebeskyttelse && (
                <Tag data-color="warning" variant="outline" size="small" className="tabell-etikett">
                    {`${bruker.etiketter.adressebeskyttelse}`}
                </Tag>
            )}
            {!skjermetInfo.hidden && (
                <Tag variant={skjermetInfo.type} size="small">
                    {`${skjermetInfo.tittel}`}
                </Tag>
            )}
            {bruker.etiketter.trengerOppfolgingsvedtak && (
                <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                    Trenger oppfølgingsvedtak § 14 a
                </Tag>
            )}
            {bruker.etiketter.trengerOppfolgingsvedtak &&
                bruker.etiketter.profileringResultat === Profileringsresultat.OPPGITT_HINDRINGER && (
                    <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                        Oppgitt hindringer
                    </Tag>
                )}
            {bruker.etiketter.trengerOppfolgingsvedtak &&
                bruker.etiketter.profileringResultat === Profileringsresultat.ANTATT_GODE_MULIGHETER && (
                    <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                        Antatt gode muligheter
                    </Tag>
                )}
            {bruker.etiketter.trengerOppfolgingsvedtak &&
                bruker.etiketter.profileringResultat === Profileringsresultat.ANTATT_BEHOV_FOR_VEILEDNING && (
                    <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                        Antatt behov for veiledning
                    </Tag>
                )}
            {bruker.etiketter.sykmeldtMedArbeidsgiver && (
                <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                    Sykmeldt med arbeidsgiver
                </Tag>
            )}
            {bruker.etiketter.sykmeldtUtenArbeidsgiver && (
                <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                    Sykmeldt uten arbeidsgiver
                </Tag>
            )}
            {bruker.etiketter.kandidatForAvslutning && (
                <Tag data-color="warning" variant="outline" size="small" className="tabell-etikett">
                    Kandidat for avslutning
                </Tag>
            )}
            {visNyBruker && bruker.etiketter.nyForVeileder && (
                <Tag data-color="info" variant="outline" size="small" className="tabell-etikett">
                    Ny bruker
                </Tag>
            )}
        </>
    );
};
