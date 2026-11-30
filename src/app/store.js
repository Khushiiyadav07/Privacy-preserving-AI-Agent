import { configureStore } from '@reduxjs/toolkit'
import uiReducer from '@/app/uiSlice'
import { baseApi } from '@/services/baseApi'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})
