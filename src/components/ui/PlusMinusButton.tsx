import { Minus, Plus } from "lucide-react";

export interface PlusMinusButtonProps {
  count: number;
  onDecrease: () => void;
  onIncrease: () => void;
  disableMinus?: boolean;
  disablePlus?: boolean;
  size?: string | number;
}

export function PlusMinusButton({ count, onDecrease, onIncrease, disableMinus, disablePlus, size }: PlusMinusButtonProps) {
  return (
    <div className="w-max grid grid-cols-3 place-items-center">
      <button
        className="aspect-square p-1 bg-background-light text-primary text-sm rounded-full border-2 border-background-silence cursor-pointer disabled:text-background-silence disabled:opacity-75"
        onClick={() => onDecrease()}
        disabled={disableMinus}
      >
        <Minus size={size || 16} />
      </button>
      <span className="text-lg leading-px text-foreground-light">{count}</span>
      <button
        className="aspect-square p-1 bg-primary text-white text-sm rounded-full border-2 border-primary-silence cursor-pointer disabled:text-primary-silence disabled:opacity-75"
        onClick={() => onIncrease()}
        disabled={disablePlus}
      >
        <Plus size={size || 16} />
      </button>
    </div>
  );
}