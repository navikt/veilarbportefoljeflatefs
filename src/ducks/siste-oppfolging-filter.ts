import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {CLEAR_FILTER, SETT_FILTERVALG} from './filtrering';
import {OversiktType} from './ui/valgte-kolonner';
import {SisteOppfolgingFilter} from '../filtrering/filtrering-status/siste-oppfolging-filter-utils';
import {VELG_MINE_FILTER} from './lagret-filter-ui-state';
import {Oppfolgingsoversikt, stotterSisteOppfolging} from '../filtrering/filtrering-status/filter-utils';

const tomtFilter: SisteOppfolgingFilter = {typer: []};
const initialState: Record<Oppfolgingsoversikt, SisteOppfolgingFilter> = {
    [OversiktType.minOversikt]: tomtFilter,
    [OversiktType.enhetensOversikt]: tomtFilter
};

const slice = createSlice({
    name: 'sisteOppfolgingFilter',
    initialState,
    reducers: {
        endreOppfolgingFilter: (
            state,
            {
                payload: {oversikt, endring}
            }: PayloadAction<{oversikt: Oppfolgingsoversikt; endring: Partial<SisteOppfolgingFilter>}>
        ) => {
            state[oversikt] = {...state[oversikt], ...endring};
        },
        nullstillOppfolgingFilter: (state, {payload: oversikt}: PayloadAction<Oppfolgingsoversikt>) => {
            state[oversikt] = tomtFilter;
        }
    },
    extraReducers: builder => {
        builder.addMatcher(
            (action: {type: string; name?: OversiktType}): action is {type: string; name: Oppfolgingsoversikt} =>
                stotterSisteOppfolging(action.name) &&
                [CLEAR_FILTER, SETT_FILTERVALG, VELG_MINE_FILTER].includes(action.type),
            (state, action) => {
                state[action.name] = tomtFilter;
            }
        );
    }
});

export const {endreOppfolgingFilter, nullstillOppfolgingFilter} = slice.actions;
export const sisteOppfolgingFilterReducer = slice.reducer;
