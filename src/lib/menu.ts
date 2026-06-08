import { MenuItem } from "./schemas/menu";

export const getMenuItem = (id: number | string, items: MenuItem[]) =>
  items.find((i) => `${i.item_id}` == `${id}`);
