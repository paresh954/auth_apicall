export const API_ENDPOINTS = {
  register: "/auth/signup",
  login: "/auth/login",
  forgotPassword: "/auth/forget",
  resetPassword: "/auth/changePassword",
  taskAdd: "/task/add",
  taskGet: "/task",
  taskUpdate: "/task",
  taskDelete: "/task",
} as const;
