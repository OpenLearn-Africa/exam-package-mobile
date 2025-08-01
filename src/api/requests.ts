import axios, {
  type AxiosError,
  type AxiosRequestHeaders,
  type InternalAxiosRequestConfig,
} from 'axios';

// import { queryClient } from '@/common/queryClient';
import {
  API_BASE_URL,
  UNAUTHORIZED_ERROR_CODE,
  //   USER_DETAILS,
} from '@/constants/variables';
import { getUserToken } from '@/utils/asyncStorage';

export function logout() {
  //   const currentPath = window.location.pathname + window.location.search;
  //   const encodedFrom = encodeURIComponent(currentPath);
  //   storage.remove(ACCESS_TOKEN_STORAGE_KEY);
  //   storage.remove(USER_DETAILS);
  //   queryClient.clear();
  //   window.location.href = `/?from=${encodedFrom}`;
}

const request = axios.create({
  baseURL: API_BASE_URL,
});

request.interceptors.request.use(async (config) => {
  const accessToken = (await getUserToken()) ?? '';
  const newConfig: InternalAxiosRequestConfig = { ...config };

  // console.log({ accessToken });

  if (!newConfig.headers) return newConfig;

  const requiresNoToken = newConfig.headers['noToken'] as boolean;
  delete newConfig.headers['noToken'];

  if (!accessToken || requiresNoToken) return newConfig;

  newConfig.headers = {
    Authorization: `Bearer ${accessToken as string}`,
    ...newConfig.headers,
  } as AxiosRequestHeaders;

  return newConfig;
});

request.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error: AxiosError) {
    const accessToken = (await getUserToken()) ?? '';

    // console.log(error);

    // if user's token has expired
    if (error?.status === UNAUTHORIZED_ERROR_CODE && accessToken) {
      // log user out
      logout();
    }

    return Promise.reject(error);
  },
);

export default request;
