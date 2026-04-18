import { MouseEventHandler } from "react";
import { Handbag } from "lucide-react";

export default function FinishOrderButton({
  length,
  onClick
}: {
  length: number;
  onClick: MouseEventHandler<HTMLDivElement>;
}) {
  const lengthContentStr = length > 1 ? `${length} Itens` : `${length} Item`;
  return (
    <div
      className="w-full fixed bottom-8 left-0 z-20 flex flex-row justify-center items-center p-4"
      onClick={onClick}
    >
      <div className="w-max px-8 py-4 h-max mx-auto flex flex-row justify-center items-center flex-wrap-reverse gap-4 bg-primary border-2 border-primary-silence text-white rounded-3xl shadow-lg cursor-pointer">
        <div className="text-center">
          <span className="block text-xl font-bold">Finalizar Pedido</span>
          <span className="block text-md font-normal">{lengthContentStr}</span>
        </div>
        <Handbag />
      </div>
    </div>
  );
}