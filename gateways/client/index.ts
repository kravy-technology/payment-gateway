import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";

export class HttpClient {
  private static client: AxiosInstance = axios.create({
    timeout: 15000,

    headers: {
      "Content-Type": "application/json",
    },
  });

  static async post<T = any>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.post<T>(url, body, config);
      return response.data;
    } catch (error) {
      const err = error as AxiosError<any>;
      throw new Error(err.response?.data?.error?.description || err.response?.data?.message || err.response?.data || err.message || "Something went wrong");
    }
  }

  static async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.get<T>(url, config);

      return response.data;
    } catch (error) {
      const err = error as AxiosError<any>;

      throw new Error(err.response?.data?.error?.description || err.response?.data?.message || err.response?.data || err.message || "Something went wrong");
    }
  }

  static async put<T = any>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.put<T>(url, body, config);

      return response.data;
    } catch (error) {
      const err = error as AxiosError<any>;

      throw new Error(err.response?.data?.error?.description || err.response?.data?.message || err.response?.data || err.message || "Something went wrong");
    }
  }

  static async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.delete<T>(url, config);

      return response.data;
    } catch (error) {
      const err = error as AxiosError<any>;

      throw new Error(err.response?.data?.error?.description || err.response?.data?.message || err.response?.data || err.message || "Something went wrong");
    }
  }

  static async patch<T = any>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.client.patch<T>(url, body, config);

      return response.data;
    } catch (error) {
      const err = error as AxiosError<any>;
      throw new Error(err.response?.data?.error?.description || err.response?.data?.message || err.response?.data || err.message || "Something went wrong");
    }
  }
}
