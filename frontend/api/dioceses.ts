import { apiGet, apiSend } from "./client";

export type Diocese = {
  id: number;
  name: string;
  slug: string;
  image: string;
  status: "active" | "hidden";
};

export const diocesesApi = {
  list: () => apiGet<Diocese[]>("/api/dioceses"),
  get: (id: number) => apiGet<Diocese>(`/api/dioceses/${id}`),
  create: (body: Partial<Diocese>) =>
    apiSend<Diocese>("/api/dioceses", "POST", body),
  update: (id: number, body: Partial<Diocese>) =>
    apiSend<Diocese>(`/api/dioceses/${id}`, "PUT", body),
  remove: (id: number) => apiSend(`/api/dioceses/${id}`, "DELETE"),
};
