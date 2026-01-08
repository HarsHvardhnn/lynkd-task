import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Store } from '../../types';

interface StoreState {
  store: Store | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: StoreState = {
  store: null,
  isLoading: false,
  error: null,
};

const storeSlice = createSlice({
  name: 'store',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setStore: (state, action: PayloadAction<Store>) => {
      state.store = action.payload;
    },
    updateStore: (state, action: PayloadAction<Partial<Store>>) => {
      if (state.store) {
        state.store = { ...state.store, ...action.payload };
      }
    },
    toggleStoreStatus: (state) => {
      if (state.store) {
        state.store.isOpen = !state.store.isOpen;
      }
    },
  },
});

export const { setLoading, setError, setStore, updateStore, toggleStoreStatus } =
  storeSlice.actions;
export default storeSlice.reducer;


