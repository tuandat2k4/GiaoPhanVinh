export type CategoryRow = {
  id: number;
  name: string;
  slug: string;
  parent?: string;
  parentId: number | null;
  postCount: number;
  status: "active" | "hidden";
  order: number;
  createdAt: string;
  image: string;
  description: string;
  showInMenu: boolean;
  featured: boolean;
};
