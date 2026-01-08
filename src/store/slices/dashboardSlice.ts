import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DashboardStats, PeriodFilter } from '../../types';

interface DashboardState {
  stats: DashboardStats | null;
  period: PeriodFilter;
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  period: 'TODAY',
  isLoading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setStats: (state, action: PayloadAction<DashboardStats>) => {
      state.stats = action.payload;
    },
    setPeriod: (state, action: PayloadAction<PeriodFilter>) => {
      state.period = action.payload;
    },
  },
});

export const { setLoading, setError, setStats, setPeriod } = dashboardSlice.actions;
export default dashboardSlice.reducer;


