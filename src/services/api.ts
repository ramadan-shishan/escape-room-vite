import axios, { type AxiosInstance } from 'axios';
import {
  AUTH_TOKEN_HEADER,
  BACKEND_URL,
  REQUEST_TIMEOUT,
} from '../const/api';
import { getToken } from './token';

const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

  api.interceptors.request.use((config) => {
    const token = getToken();

    if (token) {
      config.headers = config.headers ?? {};
      config.headers[AUTH_TOKEN_HEADER] = token;
    }

    return config;
  });

  return api;
};

export { createAPI };
