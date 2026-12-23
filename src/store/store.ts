import { configureStore } from '@reduxjs/toolkit';

import { appReducer } from './slices/appSlice';
import { kreweReducer } from './slices/kreweSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    krewe: kreweReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
