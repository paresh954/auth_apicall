import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { authEndpoints } from "./authEndPoints";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_AUTH_BASE_URL }),
  endpoints: (builder) => authEndpoints(builder),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useForgotPaswordMutation,
  useResetPasswordMutation,
  useTaskAddMutation,
  useTaskGetQuery,
  useTaskUpdateMutation,
  useTaskDeleteMutation,
} = authApi;
