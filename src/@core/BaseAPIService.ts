// BaseAPIService.ts
import type { App } from 'vue'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import axios from 'axios'
import VueAxios from 'vue-axios'

interface CustomAxiosInstance extends AxiosInstance {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>
  post<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T>
  put<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T>
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T>
}

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
}) as CustomAxiosInstance

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  error => {
    const errorInfo = {
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
      data: error.response?.data,
    }

    return Promise.reject(errorInfo)
  },
)

class BaseAPIService {
  protected static staticClient = apiClient

  constructor(protected resource?: string) {}

  public static init(app: App<Element>): void {
    app.use(VueAxios, axios)
    app.config.globalProperties.$api = apiClient
  }

  protected async query<T>(path: string = '', params: AxiosRequestConfig = {}): Promise<T> {
    const url = this.buildUrl(path)

    return apiClient.get<T>(url, params)
  }

  protected async get<T>(path: string = ''): Promise<T> {
    const url = this.buildUrl(path)

    return apiClient.get<T>(url)
  }

  protected async post<T>(path: string, data = {}): Promise<T> {
    const url = this.buildUrl(path)

    return apiClient.post<T>(url, data)
  }

  protected async put<T>(data: unknown, path: string = ''): Promise<T> {
    const url = this.buildUrl(path)

    return apiClient.put<T>(url, data)
  }

  protected async delete<T>(path: string = ''): Promise<T> {
    const url = this.buildUrl(path)

    return apiClient.delete<T>(url)
  }

  private buildUrl(path: string): string {
    return path ? `${this.resource}/${path}` : this.resource!
  }
}

export default BaseAPIService
