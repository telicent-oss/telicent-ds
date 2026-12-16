import axios from "axios";

import type { RequestApi } from "./types";

// AuthProvider attaches the login client to this instance.
export const createRequestApi = (baseURL?: string): RequestApi => {
  const instance = axios.create({
    baseURL,
    withCredentials: true, // Ensure cookies are always sent
  });

  return { instance, build: () => ({ instance }) };
};

// Backward compatibility alias
export const createApi = createRequestApi;
