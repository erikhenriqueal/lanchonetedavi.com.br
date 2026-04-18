import { useState } from "react";
import { Search } from "lucide-react";

import { type OrderItem } from "@/sampleData";

import { usePhoneInput } from "@/hooks/usePhoneInput";
import { type Address, useCEPInput } from "@/hooks/useCEPInput";

import PopUpScreen from "./PopUpScreen";
import OrderItemDetails from "./OrderItemDetails";
import { formatBRL } from "@/lib/number";

export default function OrderReviewScreen({
  items,
  onClose
}: {
  items: OrderItem[];
  onClose: () => void;
}) {
  const { handleChange: handlePhoneChange } = usePhoneInput();
  const [phone, setPhone] = useState("");
  const [, setPhoneRaw] = useState("");

  const { handleChange: handleCEPChange, handleBlur: handleCEPBlur } = useCEPInput();
  const [cepFetchStatus, setCEPFetchStatus] = useState<"idle" | "fetching" | "fetched" | "error">("idle");
  const [cep, setCEP] = useState("");
  const [address, setAddress] = useState<{ [key in keyof Address]: string }>({
    street: "",
    number: "",
    neighborhood: "",
    city: "",
    state: ""
  });

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof Address) => {
    setAddress(prev => ({ ...prev, [field]: e.target.value }));
  }

  const itemsPrice = items.reduce((p, c) => p + c.totalPrice, 0);
  // TODO: Implement shipping tax calculation system
  const shippingTax = 5;

  return (
    <PopUpScreen onClose={onClose}>
      <div className="w-full max-w-lg h-full flex flex-col p-4 space-y-4 bg-background rounded-3xl border-2 border-t-0 border-border shadow-lg overflow-hidden">
        {/* Header */}
        <div className="w-full h-16 bg-primary rounded-2xl border-2 border-primary-silence shadow-lg flex justify-center items-center">
          <span className="block text-xl font-bold text-white leading-tight">
            Detalhes do Pedido
          </span>
        </div>
        {/* Details */}
        <div className="w-full h-full max-h-full overflow-auto select-none space-y-4 [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {/* Items */}
          <div>
            <span className="block text-center text-2xl font-semibold text-foreground">
              Itens
            </span>
            <div className="w-full h-min max-h-full flex flex-col gap-4 py-4">

              {
                items.map((item, index) => {
                  return <OrderItemDetails
                    key={index}
                    label={item.label}
                    price={item.price}
                    additionals={item.additionals}
                    notes={item.notes}
                    totalPrice={item.totalPrice}
                  />;
                })
              }

            </div>
          </div>
          {/* User Details */}
          <div>
            <span className="block text-center text-2xl font-semibold text-foreground">
              Contato
            </span>
            <div className="text-lg space-y-4 mt-4">
              <label
                className="block w-full"
                htmlFor="order-username-input"
              >
                <span className="ml- text-foreground-light">Seu nome</span>
                <input
                  id="order-username-input"
                  className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                  type="text"
                  placeholder="Qual o seu nome?"
                  required
                />
              </label>
              <label
                className="block w-full"
                htmlFor="order-phone-input"
              >
                <span className="text-foreground-light">Seu telefone</span>
                <input
                  value={phone}
                  onChange={(e) => handlePhoneChange(e, setPhone, setPhoneRaw)}
                  id="order-phone-input"
                  className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                  type="tel"
                  placeholder="Telefone/WhatsApp?"
                  maxLength={15}
                  required
                />
              </label>
            </div>
          </div>
          {/* Address */}
          <div>
            <span className="block text-center text-2xl font-semibold text-foreground">
              Endereço
            </span>
            <div className="text-lg space-y-4 mt-4">
              {/* CEP search */}
              <label
                className="block w-full"
                htmlFor="order-cep-input"
              >
                <span className="text-foreground-light">Buscar CEP</span>
                <div className={
                  "w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem] flex flex-row" +
                  (
                    cepFetchStatus === "fetching" ? " animate-pulse bg-[#ffffff50] cursor-wait" :
                      cepFetchStatus === "error" ? " border-red-500" : ""
                  )
                }
                >
                  <input
                    value={cep}
                    onChange={ev => handleCEPChange(ev, setCEP)}
                    onBlur={ev => handleCEPBlur(ev, setCEP, setAddress, setCEPFetchStatus)}
                    id="order-cep-input"
                    className="w-full outline-none placeholder:text-[1rem]"
                    type="text"
                    placeholder="Digite seu CEP"
                    disabled={cepFetchStatus === "fetching"}
                  />
                  <button type="button">
                    <Search />
                  </button>
                </div>
              </label>

              {/* Full Address */}

              <span className="block text-center my-4 text-sm text-foreground-light">Ou digite manualmente</span>
              <div className="flex flex-row gap-2">
                <label
                  className="block w-full"
                  htmlFor="order-address-input"
                >
                  <span className="text-foreground-light">Rua</span>
                  <input
                    id="order-address-input"
                    value={address.street}
                    onChange={ev => handleAddressChange(ev, "street")}
                    className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                    type="text"
                    placeholder="Qual o nome da rua?"
                    disabled={cepFetchStatus === "fetching"}
                    required
                  />
                </label>
                <label
                  className="block w-full max-w-1/3"
                  htmlFor="order-number-input"
                >
                  <span className="text-foreground-light">Número</span>
                  <input
                    value={address.number}
                    onChange={ev => handleAddressChange(ev, "number")}
                    id="order-number-input"
                    className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                    type="text"
                    placeholder="Nº ou S/N?"
                    disabled={cepFetchStatus === "fetching"}
                    required
                  />
                </label>
              </div>
              <label
                className="block w-full"
                htmlFor="order-neighborhood-input"
              >
                <span className="text-foreground-light">Bairro</span>
                <input
                  value={address.neighborhood}
                  onChange={ev => handleAddressChange(ev, "neighborhood")}
                  id="order-neighborhood-input"
                  className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                  type="text"
                  placeholder="Qual bairro?"
                  disabled={cepFetchStatus === "fetching"}
                  required
                />
              </label>
              <label
                className="block w-full"
                htmlFor="order-city-input"
              >
                <span className="text-foreground-light">Cidade</span>
                <input
                  value={address.city}
                  onChange={ev => handleAddressChange(ev, "city")}
                  id="order-city-input"
                  className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                  type="text"
                  placeholder="Qual cidade?"
                  disabled={cepFetchStatus === "fetching"}
                  required
                />
              </label>
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="relative border-t-2 border-border pt-4 w-full flex items-center justify-between gap-4">
          <div>
            <div className="flex flex-row justify-between">
              <span className="text-sm font-light text-foreground-light">{items.length} itens</span>
              <span className="text-sm font-semibold text-foreground-light">{formatBRL(itemsPrice)}</span>
            </div>
            <div className="flex flex-row justify-between">
              <span className="text-sm font-light text-foreground-light">Frete</span>
              <span className="text-sm font-semibold text-foreground-light">{formatBRL(shippingTax)}</span>
            </div>
            <span className="text-lg font-bold text-foreground-light float-right">Total: {formatBRL(itemsPrice + shippingTax)}</span>
          </div>
          <button className="w-max py-4 px-6 bg-primary rounded-3xl border-2 border-primary-silence shadow-lg text-2xl font-bold text-white">
            Finalizar
          </button>
        </div>
      </div>
    </PopUpScreen>
  );
}