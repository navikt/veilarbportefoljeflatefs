import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {CLEAR_FILTER, SETT_FILTERVALG} from './filtrering';
import {OversiktType} from './ui/valgte-kolonner';
import {SisteOppfolgingFilter} from '../filtrering/filtrering-status/siste-oppfolging-filter-utils';
import {VELG_MINE_FILTER} from './lagret-filter-ui-state';

const initialState: SisteOppfolgingFilter = {typer: []};

const slice = createSlice({
    name: 'sisteOppfolgingFilter',
    initialState,
    reducers: {
        endreOppfolgingFilter: (state, action: PayloadAction<Partial<SisteOppfolgingFilter>>) => ({
            ...state,
            ...action.payload
        }),
        nullstillOppfolgingFilter: () => initialState
    },
    extraReducers: builder => {
        builder.addMatcher(
            (action: {type: string; name?: OversiktType}) =>
                action.name === OversiktType.minOversikt &&
                [CLEAR_FILTER, SETT_FILTERVALG, VELG_MINE_FILTER].includes(action.type),
            () => initialState
        );
    }
});

export const {endreOppfolgingFilter, nullstillOppfolgingFilter} = slice.actions;
export const sisteOppfolgingFilterReducer = slice.reducer;
