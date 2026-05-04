import { axiosClient } from './axiosClient';
import type { ApiResponse, AuthTokenResponse, UserProfileInfo } from '../types/api';
import type { LoginRequest, RegisterRequest, RegisterResponse } from '../types/auth';

export const authApi = {
  login: (data: LoginRequest) =>
    axiosClient.post<any, ApiResponse<AuthTokenResponse>>('/auth/login', data),

  register: (data: RegisterRequest) =>
    axiosClient.post<any, ApiResponse<RegisterResponse>>('/auth/register', data),

  logout: () =>
    axiosClient.post<any, ApiResponse<string>>('/auth/logout', {}),

  getProfile: () =>
    axiosClient.get<any, ApiResponse<UserProfileInfo>>('/auth/me'),
};
