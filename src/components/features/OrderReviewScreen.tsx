import { type DetailedOrderItem } from "@/hooks/useLocalStorage";

import { PopUpScreen } from "../ui/PopUpScreen";
import OrderReviewCard from "./OrderReviewCard";

export default function OrderReviewScreen({
  items,
  onClose,
  onItemDelete,
  onItemEdit,
}: {
  items: DetailedOrderItem[];
  onClose: () => void;
  onItemDelete: (orderIndex: number) => void;
  onItemEdit: (orderIndex: number) => void;
}) {
  return (
    <PopUpScreen onClose={onClose}>
      <OrderReviewCard
        items={items}
        onItemEdit={onItemEdit}
        onItemDelete={(item) => onItemDelete(item.order_index)}
      />
    </PopUpScreen>
  );
}
