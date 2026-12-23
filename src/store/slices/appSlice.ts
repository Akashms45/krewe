import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface AppState {
  isReady: boolean;
  themePreference: ThemePreference;
}

const initialState: AppState = {
  isReady: true,
  themePreference: 'system',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setAppReady(state, action: PayloadAction<boolean>) {
      state.isReady = action.payload;
    },
    setThemePreference(state, action: PayloadAction<ThemePreference>) {
      state.themePreference = action.payload;
    },
  },
});

export const { setAppReady, setThemePreference } = appSlice.actions;
export const appReducer = appSlice.reducer;
