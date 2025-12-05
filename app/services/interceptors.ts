import axios, { AxiosError } from "axios";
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
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("accessToken")
        : null;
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
    const originalRequest: any = error.config;
    let errorMessage;

    if (!error.response) {
      errorMessage = "Network Error";
    } else {
      const data: any = error.response.data;

      if (error.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        try {
          const refreshToken =
            typeof window !== "undefined"
              ? localStorage.getItem("refreshToken")
              : null;
          if (refreshToken) {
            const response = await axios.post(`${URL}/refresh`, {
              refreshToken,
            });
            const { accessToken } = response.data;
            localStorage.setItem("accessToken", accessToken);
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return authInstance(originalRequest);
          }
        } catch (refreshError) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      }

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
