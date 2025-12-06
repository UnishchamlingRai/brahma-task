import axios, { AxiosError } from "axios";
import { getSession } from "next-auth/react";

const URL = process.env.NEXT_PUBLIC_API_URL;

const authInstance = axios.create({
  baseURL: URL,
});

const baseInstance = axios.create({
  baseURL: URL,
});

baseInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

baseInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    let errorMessage;
    if (!error.response) {
      errorMessage = "Network Error";
    } else {
      const data: any = error.response.data;
      if (error.status === 500) {
        errorMessage = "Network Error";
      }
      if (error.status === 401) {
        errorMessage = data.detail;
      }
      if (error.status === 410) {
        errorMessage = data.details;
      }
      if (error.status === 403) {
        errorMessage = data.detail;
      }
      if (error.status === 404) {
        errorMessage = data.detail;
      }
      if (error.status === 400) {
        if (data.details) {
          errorMessage = data.details;
        } else {
          Object.keys(data).forEach((key) => {
            errorMessage = data[key];
          });
        }
      }
    }
    const err = new Error(errorMessage);
    return Promise.reject(err);
  }
);

authInstance.interceptors.request.use(
  async (config) => {
    // Use getSession() instead of useSession() hook
    const session = await getSession();
    const token = session?.accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

authInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    let errorMessage;
    if (!error.response) {
      errorMessage = "Network Error";
    } else {
      const data: any = error.response.data;

      if (error.status === 500) {
        errorMessage = "Network Error";
      }
      if (error.status === 401) {
        errorMessage = data.detail;
      }
      if (error.status === 403) {
        errorMessage = data.detail;
      }
      if (error.status === 410) {
        errorMessage = data.details;
      }
      if (error.status === 404) {
        errorMessage = data.detail;
      }
      if (error.status === 422) {
        errorMessage = data.detail;
      }
      if (error.status === 400) {
        if (data.details) {
          errorMessage = data.details;
        } else {
          Object.keys(data).forEach((key) => {
            errorMessage = data[key];
          });
        }
      }
    }
    const err = new Error(errorMessage);
    return Promise.reject(err);
  }
);

export { authInstance, baseInstance };
