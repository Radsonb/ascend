import { apiClient } from "../apiClient";
import { HttpClient } from "./HttpClient";

export const httpClient = new HttpClient(apiClient);
export { apiClient } from "../apiClient";