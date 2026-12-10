import dayjs from 'dayjs';
import {SisteOppfolgingData} from '../../typer/bruker-modell';

export type Oppfolgingstype = 'mote' | 'dialog' | 'samtalereferat';

export interface SisteOppfolgingFilter {
    fraDato?: string;
    typer: Oppfolgingstype[];
    datoFeil?: string;
}

export const oppfolgingstyper: {value: Oppfolgingstype; label: string}[] = [
    {value: 'mote', label: 'Møte'},
    {value: 'dialog', label: 'Dialog'},
    {value: 'samtalereferat', label: 'Samtalereferat'}
];

export const alleOppfolgingstyper = oppfolgingstyper.map(type => type.value);

export function hentSisteOppfolging(
    data: SisteOppfolgingData | null,
    typer: Oppfolgingstype[],
    fraDato?: string,
    iDag = dayjs()
) {
    const kontakter = [
        {type: 'mote', hendelse: data?.sisteMoteGjennomfort},
        {type: 'dialog', hendelse: data?.sisteMeldingVeileder},
        {type: 'dialog', hendelse: data?.sisteMeldingBruker},
        {type: 'samtalereferat', hendelse: data?.motereferat}
    ] as const;
    let siste: {type: Oppfolgingstype; id: string; tidspunkt: string} | undefined;
    for (const {type, hendelse} of kontakter) {
        if (!hendelse || !typer.includes(type)) {
            continue;
        }
        const dato = dayjs(hendelse.tidspunkt);
        if (!dato.isValid() || dato.isAfter(iDag, 'day') || (fraDato && dato.isBefore(fraDato, 'day'))) {
            continue;
        }
        if (!siste || dato.isAfter(siste.tidspunkt)) {
            siste = {...hendelse, type};
        }
    }
    return siste;
}

export const oppfolgingsperioder = [
    {value: 'uten', label: 'Uten fra-dato'},
    {value: 'uke', label: 'Siste uke'},
    {value: '30dager', label: 'Siste 30 dager'},
    {value: '3mnd', label: 'Siste 3 mnd.'},
    {value: '6mnd', label: 'Siste 6 mnd.'}
] as const;

export function fraDatoForPeriode(periode: string, idag = new Date()): Date | undefined {
    const dato = dayjs(idag).startOf('day');
    switch (periode) {
        case 'uten':
            return undefined;
        case 'uke':
            return dato.subtract(6, 'day').toDate();
        case '30dager':
            return dato.subtract(29, 'day').toDate();
        case '3mnd':
            return dato.subtract(3, 'month').toDate();
        case '6mnd':
            return dato.subtract(6, 'month').toDate();
        default:
            throw new Error(`Ukjent oppfølgingsperiode: ${periode}`);
    }
}

export function periodeForFraDato(fraDato?: string, idag = new Date()): string {
    if (!fraDato) {
        return 'uten';
    }
    return (
        oppfolgingsperioder.find(
            periode =>
                periode.value !== 'uten' &&
                dayjs(fraDatoForPeriode(periode.value, idag)).format('YYYY-MM-DD') === fraDato
        )?.value ?? 'egendefinert'
    );
}
