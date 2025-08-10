// src/api/services/auth.ts
import {
  type RegisterFormData,
  type AuthResponse,
  type LoginFormData,
  type ForgotPasswordFormData,
  type resetPassword,
  type ItemsFormData,
  type TaskResponse,
  type updateTask,
} from "@/types/auth";
import { API_ENDPOINTS } from "@/api/constants";
import { type EndpointBuilder } from "@reduxjs/toolkit/query";

export const authEndpoints = (builder: EndpointBuilder<any, any, any>) => ({
  register: builder.mutation<AuthResponse, RegisterFormData>({
    query: (data) => ({
      url: API_ENDPOINTS.register,
      method: "POST",
      body: data,
    }),
  }),
  login: builder.mutation<AuthResponse, LoginFormData>({
    query: (data) => ({
      url: API_ENDPOINTS.login,
      method: "POST",
      body: data,
    }),
  }),
  forgotPasword: builder.mutation<AuthResponse, ForgotPasswordFormData>({
    query: (data) => ({
      url: API_ENDPOINTS.forgotPassword,
      method: "POST",
      body: data,
    }),
  }),
  resetPassword: builder.mutation<AuthResponse, resetPassword>({
    query: (data) => ({
      url: API_ENDPOINTS.resetPassword,
      method: "POST",
      body: data,
    }),
  }),
  taskAdd: builder.mutation<AuthResponse, ItemsFormData>({
    query: (data) => ({
      url: API_ENDPOINTS.taskAdd,
      method: "POST",
      body: data,
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    }),
  }),
  taskGet: builder.query<TaskResponse, { token: string }>({
    query: ({ token }) => ({
      url: API_ENDPOINTS.taskGet,
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
  }),
  taskUpdate: builder.mutation<AuthResponse, updateTask>({
    query: (data) => ({
      url: `${API_ENDPOINTS.taskUpdate}/${data._id}`,
      method: "PATCH",
      body: data,
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    }),
  }),
  taskDelete: builder.mutation<AuthResponse, { _id: string; token: string }>({
    query: (data) => ({
      url: `${API_ENDPOINTS.taskDelete}/${data._id}`,
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    }),
  }),
});
