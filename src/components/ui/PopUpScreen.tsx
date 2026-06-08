import { X } from "lucide-react";

export function PopUpScreen({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose?: () => void;
}) {
  return (
    <div
      className="fixed z-9999 top-0 left-0 w-full h-full p-4 bg-[#00000080] flex items-center justify-center text-2xl font-bold text-foreground"
      onClick={(ev) => onClose && ev.target === ev.currentTarget && onClose()}
    >
      {onClose && (
        <div
          className="sm:hidden absolute top-0 right-0 p-2 mr-2 mt-2 bg-background-silence text-foreground-light rounded-full border-2 border-background-light shadow-lg cursor-pointer"
          onClick={() => onClose && onClose()}
        >
          <X />
        </div>
      )}
      {children}
    </div>
  );
}
