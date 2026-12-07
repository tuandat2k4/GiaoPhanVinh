import { apiGet, apiSend } from "./client";

export type Category = {
  id: number;
  name: string;
  slug: string;
  parent_id: number | null;
  parent_name: string | null;
  post_count: number;
  status: "active" | "hidden";
  sort_order: number;
  image: string;
  description: string;
  show_in_menu: boolean;
  featured: boolean;
  created_at: string;
};

export type CategoryTrash = Category & {
  deleted_at: string | null;
  deleted_by: string;
};

export type CategoryQuery = {
  status?: "active" | "hidden";
  show_in_menu?: boolean;
  parent_id?: number | "null" | "root";
};

const toQuery = (query?: CategoryQuery) => {
  if (!query) return "";

  const params = new URLSearchParams();

  if (query.status) params.set("status", query.status);
  if (query.show_in_menu !== undefined) {
    params.set("show_in_menu", String(query.show_in_menu));
  }
  if (query.parent_id !== undefined && query.parent_id !== null) {
    params.set("parent_id", String(query.parent_id));
  }

  const s = params.toString();
  return s ? `?${s}` : "";
};

export const categoriesApi = {
  list: (query?: CategoryQuery) =>
    apiGet<Category[]>(`/api/categories${toQuery(query)}`),
  menu: () =>
    apiGet<Category[]>("/api/categories?status=active&show_in_menu=true"),
  roots: () => apiGet<Category[]>("/api/categories?parent_id=null"),
  children: (parentId: number) =>
    apiGet<Category[]>(`/api/categories?parent_id=${parentId}`),
  trash: () => apiGet<CategoryTrash[]>("/api/categories/trash"),
  get: (id: number) => apiGet<Category>(`/api/categories/${id}`),
  bySlug: (slug: string) =>
    apiGet<Category>(`/api/categories/slug/${encodeURIComponent(slug)}`),
  create: (body: Partial<Category>) =>
    apiSend<Category>("/api/categories", "POST", body),
  update: (id: number, body: Partial<Category>) =>
    apiSend<Category>(`/api/categories/${id}`, "PUT", body),
  remove: (id: number, deletedBy?: string) =>
    apiSend(`/api/categories/${id}`, "DELETE", { deleted_by: deletedBy ?? "" }),
  restore: (id: number) => apiSend(`/api/categories/${id}/restore`, "POST"),
  purge: (id: number) => apiSend(`/api/categories/${id}/purge`, "DELETE"),
};
