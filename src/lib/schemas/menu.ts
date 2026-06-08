import { z } from "zod";
import { fields } from "../validation/fields";

export const ITEMS_PUBLIC_KEYS = [
  "item_id",
  "slug",
  "category_id",
  "label",
  "description",
  "additionals_choices",
  "price",
].join(",");

export const CATEGORIES_PUBLIC_KEYS = ["category_id", "slug", "label"].join(
  ",",
);

export const AdditionalChoiceSchema = z.object({
  item_id: fields.id,
  label: fields.label,
  price: fields.price,
});

export const MenuItemSchema = z.object({
  item_id: fields.id,
  slug: fields.slug,
  label: fields.label,
  description: fields.description,
  price: fields.price,
  category_id: fields.id,
  additionals_choices: z.array(AdditionalChoiceSchema).default([]),
});

export const CreateMenuItemSchema = MenuItemSchema.omit({ item_id: true });

export const UpdateMenuItemSchema = CreateMenuItemSchema.partial();

export const MenuCategorySchema = z.object({
  category_id: fields.id,
  slug: fields.slug,
  label: fields.label,
  menu_items: z.array(MenuItemSchema),
});

export const CreateMenuCategorySchema = MenuCategorySchema.omit({
  category_id: true,
  menu_items: true,
}).extend({
  slug: MenuCategorySchema.shape.slug.optional(),
});

export const UpdateMenuCategorySchema = CreateMenuCategorySchema.omit({
  slug: true,
});

export type AdditionalChoiceInput = z.infer<typeof AdditionalChoiceSchema>;
export type MenuItem = z.infer<typeof MenuItemSchema>;
export type CreateMenuItemInput = z.infer<typeof CreateMenuItemSchema>;
export type UpdateMenuItem = z.infer<typeof UpdateMenuItemSchema>;
export type MenuCategory = z.infer<typeof MenuCategorySchema>;
