import axios, { type AxiosInstance } from 'axios';
import { BACKEND_URL, REQUEST_TIMEOUT } from '../const/api';

const createAPI = (): AxiosInstance =>
  axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

export { createAPI };
