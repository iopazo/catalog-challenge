import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export type ApiRequestConfig = AxiosRequestConfig;

export async function apiRequest<T>(config: ApiRequestConfig): Promise<T> {
  const response = await apiClient.request<T>(config);
  return response.data;
}

export async function get<T>(
  url: string,
  config?: ApiRequestConfig,
): Promise<T> {
  return apiRequest<T>({ ...config, method: 'GET', url });
}

export async function post<T>(
  url: string,
  data?: unknown,
  config?: ApiRequestConfig,
): Promise<T> {
  return apiRequest<T>({ ...config, method: 'POST', url, data });
}

export async function put<T>(
  url: string,
  data?: unknown,
  config?: ApiRequestConfig,
): Promise<T> {
  return apiRequest<T>({ ...config, method: 'PUT', url, data });
}

export async function del<T>(
  url: string,
  config?: ApiRequestConfig,
): Promise<T> {
  return apiRequest<T>({ ...config, method: 'DELETE', url });
}

export default apiClient;
