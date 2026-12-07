import type { Category } from "@/services/api/categories";
import type { Diocese } from "@/services/api/dioceses";

export type NavItem = {
  label: string;
  href: string;
  subItems?: { label: string; href: string }[];
};

export const HOME_ITEM: NavItem = { label: "HOME", href: "/" };

const bySort = (a: Category, b: Category) =>
  a.sort_order - b.sort_order || a.id - b.id;

export const buildNavigation = (
  categories: Category[],
  dioceses: Diocese[] = [],
): NavItem[] => {
  const roots = categories.filter((c) => c.parent_id === null).sort(bySort);

  const items: NavItem[] = [HOME_ITEM];

  for (const root of roots) {
    let subItems = categories
      .filter((c) => c.parent_id === root.id)
      .sort(bySort)
      .map((c) => ({
        label: c.name.toUpperCase(),
        href: `/tin-tuc/${c.slug}`,
      }));

    if (root.slug === "giao-hat-giao-xu") {
      subItems = dioceses.map((d) => ({
        label: d.name.toUpperCase(),
        href: `/tin-tuc/${d.slug}`,
      }));
    }

    items.push({
      label: root.name.toUpperCase(),
      href: `/danh-muc/${root.slug}`,
      subItems,
    });
  }

  return items;
};
