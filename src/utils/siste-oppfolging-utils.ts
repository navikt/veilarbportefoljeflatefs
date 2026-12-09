import dayjs from 'dayjs';
import {SisteOppfolgingData} from '../typer/bruker-modell';

interface Oppfolging {
    dato: string;
    type: string;
}

export function hentSisteOppfolging(data: SisteOppfolgingData | null | undefined): Oppfolging | null {
    if (!data) {
        return null;
    }

    const kontakter: Oppfolging[] = [
        {dato: data.sisteMoteGjennomfort, type: 'Møte'},
        {dato: data.motereferat, type: 'Møtereferat'},
        {dato: data.sisteMeldingVeileder, type: 'Melding fra veileder'},
        {dato: data.sisteMeldingBruker, type: 'Melding fra bruker'}
    ];

    return kontakter.reduce<Oppfolging | null>((siste, kontakt) => {
        if (!kontakt.dato) {
            return siste;
        }
        return !siste || dayjs(kontakt.dato).isAfter(siste.dato) ? kontakt : siste;
    }, null);
}
