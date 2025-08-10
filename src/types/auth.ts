export interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}
export interface RegisterFormData {
  username: string;
  email: string;
  password: string;
}

export interface LoginFormData {
  username: string;
  password: string;
}

export interface ForgotPasswordFormData {
  username: string;
}

export interface AuthResponse {
  status?: boolean;
  id?: string;
  token?: string;
  data?: { username: string; email: string };
}

export interface resetPassword {
  newPassword: string;
  username: string;
  otp: string;
}
export interface resetPasswordFormData extends resetPassword {
  confirmPassword: string;
}

export interface ItemsFormData {
  _id?: string;
  title: string;
  description: string;
  token: string;
  isCompleted?: string;
}
// src/types/auth.ts or src/types/task.ts

export interface Task {
  _id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt?: string;
  updatedAt?: string;
  token?: string;
}
export interface updateTask {
  _id: string;
  isCompleted: boolean;
  token: string;
}
export interface TaskResponse {
  status: boolean;
  task: { task: Task[] };
}
