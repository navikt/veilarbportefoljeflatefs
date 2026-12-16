import {useEffect, useEffectEvent} from 'react';
import {useSelector} from 'react-redux';
import {
    Box,
    Button,
    Checkbox,
    CheckboxGroup,
    DatePicker,
    Heading,
    HelpText,
    HStack,
    Radio,
    RadioGroup,
    Select,
    useDatepicker,
    VStack
} from '@navikt/ds-react';
import dayjs from 'dayjs';
import {AppState} from '../../reducer';
import {useAppDispatch} from '../../hooks/redux/use-app-dispatch';
import {endreOppfolgingFilter, nullstillOppfolgingFilter} from '../../ducks/siste-oppfolging-filter';
import {HAR_HATT_OPPFOLGING, HAR_IKKE_HATT_OPPFOLGING} from '../filter-konstanter';
import {Oppfolgingsoversikt} from './filter-utils';
import {
    alleOppfolgingstyper,
    fraDatoForPeriode,
    Oppfolgingstype,
    oppfolgingsperioder,
    oppfolgingstyper,
    periodeForFraDato,
    SisteOppfolgingFilter as Filter
} from './siste-oppfolging-filter-utils';

interface Props {
    oversikt: Oppfolgingsoversikt;
    value: string;
    onChange: (value: string) => void;
    onReset: () => void;
}

export function SisteOppfolgingFilter({oversikt, value, onChange, onReset}: Props) {
    const filter = useSelector((state: AppState) => state.sisteOppfolgingFilter[oversikt]);
    const dispatch = useAppDispatch();
    const idag = dayjs().startOf('day').toDate();
    const endre = (endring: Partial<Filter>) => {
        dispatch(endreOppfolgingFilter({oversikt, endring}));
    };
    const {datepickerProps, inputProps, setSelected} = useDatepicker({
        defaultSelected: filter.fraDato ? dayjs(filter.fraDato).toDate() : undefined,
        toDate: idag,
        inputFormat: 'dd.MM.yyyy',
        allowTwoDigitYear: false,
        onDateChange: dato =>
            endre({fraDato: dato ? dayjs(dato).format('YYYY-MM-DD') : undefined, datoFeil: undefined}),
        onValidate: val => {
            let datoFeil: string | undefined;
            if (val.isAfter) {
                datoFeil = 'Velg dagens dato eller en tidligere dato.';
            } else if (!val.isValidDate && !val.isEmpty) {
                datoFeil = 'Skriv en gyldig dato som dd.mm.åååå.';
            }
            endre({datoFeil});
        }
    });

    const synkroniserTomDato = useEffectEvent(() => {
        if (!filter.fraDato && !filter.datoFeil && inputProps.value) {
            setSelected(undefined);
        }
    });
    useEffect(() => {
        synkroniserTomDato();
    }, [filter.fraDato, filter.datoFeil]);

    const periode = filter.datoFeil ? 'egendefinert' : periodeForFraDato(filter.fraDato, idag);
    const erTomt = !value && !filter.fraDato && !filter.datoFeil;
    const typer = (
        <Box paddingInline="space-24 space-0">
            <CheckboxGroup
                legend="Oppfølgingstyper"
                hideLegend
                size="small"
                value={filter.typer.length ? filter.typer : alleOppfolgingstyper}
                onChange={(valgte: Oppfolgingstype[]) => {
                    endre({typer: valgte});
                    if (!valgte.length) {
                        onReset();
                    }
                }}
            >
                {oppfolgingstyper.map(type => (
                    <Checkbox key={type.value} value={type.value}>
                        {type.label}
                    </Checkbox>
                ))}
            </CheckboxGroup>
        </Box>
    );

    return (
        <VStack gap="space-16">
            <HStack gap="space-8" align="center">
                <Heading level="3" size="xsmall">
                    Siste oppfølging
                </Heading>
                <HelpText aria-label="Om filteret Siste oppfølging">
                    Viser siste oppfølging av valgte typer, eller hvem som ikke har hatt oppfølging. Fra-dato er
                    valgfri.
                </HelpText>
            </HStack>
            <HStack gap="space-8" align="end" wrap>
                <DatePicker
                    {...datepickerProps}
                    onOpenToggle={() => {
                        datepickerProps.onOpenToggle?.();
                        if (!datepickerProps.open) {
                            datepickerProps.onMonthChange?.(filter.fraDato ? dayjs(filter.fraDato).toDate() : idag);
                        }
                    }}
                >
                    <DatePicker.Input
                        {...inputProps}
                        label="Fra-dato"
                        size="small"
                        placeholder="dd.mm.åååå"
                        error={filter.datoFeil}
                        onChange={event => {
                            inputProps.onChange?.(event);
                            if (event.target.value && !/^\d{2}\.\d{2}\.\d{4}$/.test(event.target.value)) {
                                endre({fraDato: undefined, datoFeil: 'Skriv en gyldig dato som dd.mm.åååå.'});
                            }
                        }}
                        onBlur={filter.datoFeil ? undefined : inputProps.onBlur}
                        onFocus={filter.datoFeil ? undefined : inputProps.onFocus}
                    />
                </DatePicker>
                <Select
                    label="Ferdigvalg for siste oppfølging"
                    hideLabel
                    size="small"
                    value={periode}
                    onChange={event => {
                        const dato = fraDatoForPeriode(event.target.value, idag);
                        setSelected(dato);
                    }}
                >
                    {oppfolgingsperioder.map(valg => (
                        <option key={valg.value} value={valg.value}>
                            {valg.label}
                        </option>
                    ))}
                    <option value="egendefinert" disabled>
                        Egendefinert
                    </option>
                </Select>
            </HStack>
            <RadioGroup
                legend="Siste oppfølging"
                hideLegend
                size="small"
                value={value}
                onChange={valgt => {
                    endre({typer: alleOppfolgingstyper});
                    onChange(valgt);
                }}
            >
                <Radio value={HAR_HATT_OPPFOLGING}>Siste oppfølging</Radio>
                {value === HAR_HATT_OPPFOLGING && typer}
                <Radio value={HAR_IKKE_HATT_OPPFOLGING}>Har ikke hatt oppfølging</Radio>
                {value === HAR_IKKE_HATT_OPPFOLGING && typer}
            </RadioGroup>
            <div>
                <Button
                    size="xsmall"
                    variant="secondary"
                    disabled={erTomt}
                    onClick={() => {
                        setSelected(undefined);
                        dispatch(nullstillOppfolgingFilter(oversikt));
                        onReset();
                    }}
                >
                    Nullstill
                </Button>
            </div>
        </VStack>
    );
}
