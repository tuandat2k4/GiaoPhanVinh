import { apiGet, apiSend } from "./client";

export type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  alt_text: string;
  category_id: number | null;
  category_name: string | null;
  author: string;
  tags: string;
  meta_title: string;
  meta_description: string;
  keywords: string;
  status: "draft" | "pending" | "published";
  views: number;
  featured: boolean;
  show_home: boolean;
  allow_comment: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PostTrash = Post & {
  deleted_at: string | null;
  deleted_by: string;
};

export type PostQuery = {
  status?: "draft" | "pending" | "published";
  category_id?: number | null;
  slug?: string;
  featured?: boolean;
  limit?: number;
  offset?: number;
};

const toQuery = (query?: PostQuery) => {
  if (!query) return "";

  const params = new URLSearchParams();

  if (query.status) params.set("status", query.status);
  if (query.category_id !== undefined && query.category_id !== null) {
    params.set("category_id", String(query.category_id));
  }
  if (query.slug) params.set("slug", query.slug);
  if (query.featured !== undefined)
    params.set("featured", String(query.featured));
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.offset !== undefined) params.set("offset", String(query.offset));

  const s = params.toString();
  return s ? `?${s}` : "";
};

export const postsApi = {
  list: (query?: PostQuery) => apiGet<Post[]>(`/api/posts${toQuery(query)}`),
  trash: () => apiGet<PostTrash[]>("/api/posts/trash"),
  get: (id: number) => apiGet<Post>(`/api/posts/${id}`),
  create: (body: Partial<Post>) => apiSend<Post>("/api/posts", "POST", body),
  update: (id: number, body: Partial<Post>) =>
    apiSend<Post>(`/api/posts/${id}`, "PUT", body),
  remove: (id: number, deletedBy?: string) =>
    apiSend(`/api/posts/${id}`, "DELETE", { deleted_by: deletedBy ?? "" }),
  restore: (id: number) => apiSend(`/api/posts/${id}/restore`, "POST"),
  purge: (id: number) => apiSend(`/api/posts/${id}/purge`, "DELETE"),
};
