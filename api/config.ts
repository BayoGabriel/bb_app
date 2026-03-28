import CONSTANT from '@/constants/contants';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import axios from 'axios';
import settings from '../config/settings';

const pendingRequests = new Map();

const API = axios.create({
  baseURL: settings.baseUrl,
  headers: {
    Accept: 'application/json',
    apiKey: settings.apiKey,
  },
});

API.interceptors.request.use(
  async (config) => {
    const { getItem } = Use_Local_Storage(CONSTANT.BOLD_APP_LOCAL_STORAGE);
    const details = await getItem();

    console.log(details, 'details___details');

    const requestKey = `${config.method}-${config.url}`;

    if (pendingRequests.has(requestKey)) {
      const lastTime = pendingRequests.get(requestKey);
      if (Date.now() - lastTime < 3000) {
        return new Promise(() => {});
      }
    }

    pendingRequests.set(requestKey, Date.now());

    if (details?.token) {
      config.headers.Authorization = `Bearer ${details?.token}`;

      config.headers.pay_token = details?.payToken;

      config.headers.deviceid = details?.deviceID;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

API.interceptors.response.use(
  (res) => {
    const requestKey = `${res.config.method}-${res.config.url}`;
    pendingRequests.delete(requestKey);

    return res;
  },
  (err) => {
    if (!err?.response) {
      return Promise.reject({
        title: 'Network Error',
        message: `It looks like there's no internet connection. Please check your connection and try again.`,
      });
    }

    throw err?.response?.data;
  }
);

export default API;
