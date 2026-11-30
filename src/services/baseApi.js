import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1'

/**
 * Base RTK Query API slice for future backend integration.
 * Individual feature endpoints can inject endpoints into this service.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),
  tagTypes: ['Session', 'PrivacyPolicy', 'AuditLog'],
  endpoints: () => ({}),
})
