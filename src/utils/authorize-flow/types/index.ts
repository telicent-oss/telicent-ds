import type { AxiosInstance } from "axios";

export interface RequestApi {
  instance: AxiosInstance;
  build: () => { instance: AxiosInstance };
}
