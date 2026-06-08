"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { createOrderAction } from "@/app/actions/orders";
import { formatPhone, parsePhone, usePhoneInput } from "@/hooks/usePhoneInput";
import { formatBRLCents } from "@/lib/number";
import { DetailedOrderItem, useUserData } from "@/hooks/useLocalStorage";
import { FullAddress, useCEPInput } from "@/hooks/useCEPInput";

import { ValidatorForm, ValidatorInput } from "../ui/FormContext";

import OrderItemDetails from "./OrderItemDetails";
import { fields } from "@/lib/validation/fields";
import { AddressSchema, CreateOrderInput } from "@/lib/schemas/order";

const clientOrderReviewSchema = z.object({
  customer_name: fields.name,
  customer_phone: fields.prettyPhone,
  "address.cep": AddressSchema.shape.cep,
  "address.street": AddressSchema.shape.street,
  "address.neighborhood": AddressSchema.shape.neighborhood,
  "address.city": AddressSchema.shape.city,
  "address.number": AddressSchema.shape.number,
  "address.addr2": AddressSchema.shape.addr2,
});

export default function OrderReviewCard({
  items,
  onItemEdit,
  onItemDelete,
}: {
  items: DetailedOrderItem[];
  onItemEdit: (orderIndex: number) => void;
  onItemDelete?: (item: DetailedOrderItem) => void;
}) {
  // Handling Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (formMessage) toast.success(formMessage);
    if (formError) toast.error(formError);
  }, [formMessage, formError]);

  // User Data Handling
  const {
    updateUserData,
    getUserData,
    setName: setUserName,
    setPhone: setUserPhone,
    setAddress: setUserAddress,
  } = useUserData();

  // Input Handlers
  const { handleChange: handlePhoneChange } = usePhoneInput();
  const { handleChange: handleCEPChange, handleBlur: handleCEPBlur } =
    useCEPInput();

  // Handling address features
  const [cepFetchStatus, setCEPFetchStatus] = useState<
    "idle" | "fetching" | "fetched" | "error"
  >("idle");

  const [cep, setCEP] = useState("");

  const handleAddressChange = (field: keyof FullAddress, value: string) => {
    setUserAddress((prev) => ({ ...prev, [field]: value }));
  };

  // Handling prices
  const orderPrice = items.reduce((p, c) => p + c.total_price * c.amount, 0);

  // TODO: Implement shipping tax calculation system
  const shippingTax = 500;

  return (
    <ValidatorForm
      schema={clientOrderReviewSchema}
      action={async (formData) => {
        setIsSubmitting(true);
        setFormError(null);

        const data = Object.fromEntries(formData);

        const orderData: CreateOrderInput = {
          customer_name: `${data["customer_name"]}`,
          customer_phone: parsePhone(`${data["customer_phone"]}`),
          address: {
            cep: `${data["address.cep"]}`,
            city: `${data["address.city"]}`,
            neighborhood: `${data["address.neighborhood"]}`,
            number: `${data["address.number"]}`,
            street: `${data["address.street"]}`,
            addr2: `${data["address.addr2"]}`,
          },
          order_items: items.map((i) => ({
            order_index: i.order_index,
            item_id: i.item_id,
            amount: i.amount,
            additionals: i.additionals,
            notes: i.notes,
          })),
          shipping_tax: shippingTax,
        };

        try {
          const res = await createOrderAction(orderData);
          console.log(res);
          if (res.error) setFormError(res.error);
          else setFormMessage("Pedido criado com sucesso!");
        } catch (err) {
          console.error(err);
          setFormError(
            "Ocorreu um erro ao criar seu pedido. Por favor, tente novamente.",
          );
        } finally {
          setIsSubmitting(false);
        }
      }}
      className="w-full max-w-lg h-full flex flex-col p-4 bg-background rounded-3xl border-2 border-t-0 border-border shadow-lg overflow-hidden"
    >
      {/* Header */}
      <div className="h-16 bg-primary rounded-2xl border-2 border-primary-silence flex justify-center items-center">
        <span className="block text-xl font-bold text-white leading-tight">
          Detalhes do Pedido
        </span>
      </div>
      {/* Details */}
      <div className="h-full max-h-full py-4 overflow-auto select-none space-y-4 [scrollbar-width:0] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {/* Items */}
        <div>
          <span className="block text-center text-2xl font-semibold text-foreground">
            Itens
          </span>
          <div className="w-full h-min max-h-full flex flex-col gap-4 py-4">
            {items.length ? (
              items.map((item, index) => {
                return (
                  <OrderItemDetails
                    key={index}
                    amount={item.amount}
                    slug={item.slug}
                    label={item.label}
                    price={item.price}
                    additionals={item.additionals}
                    notes={item.notes}
                    total_price={item.total_price}
                    onDelete={() => onItemDelete && onItemDelete(item)}
                    onEdit={() => onItemEdit(item.order_index)}
                  />
                );
              })
            ) : (
              <div className="text-center border-2 border-border rounded-2xl px-4 py-4 shadow-lg space-y-2">
                <h1 className="text-2xl text-primary font-bold">
                  Sacola vazia!!!
                </h1>
                <p className="text-lg">
                  Selecione alguns dos nossos itens para concluir seu pedido!
                </p>
              </div>
            )}
          </div>
        </div>
        {/* User Details */}
        <div>
          <span className="block text-center text-2xl font-semibold text-foreground">
            Contato
          </span>
          <div className="text-lg space-y-4 mt-4">
            <label className="block w-full" htmlFor="customer_name">
              <span className="ml- text-foreground-light">Seu nome</span>
              <ValidatorInput
                name="customer_name"
                id="customer_name"
                type="text"
                required
                className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                placeholder="Qual o seu nome?"
                value={getUserData().name ?? ""}
                onChange={(e) =>
                  updateUserData((p) => ({ ...p, name: e.target.value }))
                }
                onBlur={(e) => setUserName(e.target.value)}
              />
            </label>
            <label className="block w-full" htmlFor="customer_phone">
              <span className="text-foreground-light">Seu telefone</span>
              <ValidatorInput
                name="customer_phone"
                id="customer_phone"
                type="tel"
                maxLength={15}
                required
                className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                placeholder="Telefone/WhatsApp?"
                value={formatPhone(getUserData().phone ?? "")}
                onChange={(e) =>
                  handlePhoneChange(e.target.value, setUserPhone)
                }
              />
            </label>
          </div>
        </div>
        {/* Address */}
        <div>
          <span className="block text-center text-2xl font-semibold text-foreground">
            Endereço
          </span>
          <p className="w-full text-sm text-foreground-silence font-light text-justify italic">
            <span className="underline">Lembrete:</span> O pagamento deverá ser
            realizado na entrega
          </p>
          <div className="text-lg space-y-4 mt-4">
            {/* CEP search */}
            <label className="block w-full" htmlFor="address.cep">
              <span className="text-foreground-light">Buscar CEP</span>
              <div
                className={
                  "w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem] flex flex-row" +
                  (cepFetchStatus === "fetching"
                    ? " animate-pulse bg-[#ffffff50] cursor-wait"
                    : cepFetchStatus === "error"
                      ? " border-error"
                      : "")
                }
              >
                <ValidatorInput
                  name="address.cep"
                  id="address.cep"
                  type="text"
                  disabled={cepFetchStatus === "fetching"}
                  className="w-full outline-none placeholder:text-[1rem] autofill:shadow-[inset_0_0_0px_1000px_white]"
                  placeholder="Digite seu CEP"
                  value={cep}
                  onChange={(e) => handleCEPChange(e.target.value, setCEP)}
                  onBlur={(e) =>
                    handleCEPBlur(
                      e.target.value,
                      setCEP,
                      setUserAddress,
                      setCEPFetchStatus,
                    )
                  }
                />
                <button type="button">
                  <Search />
                </button>
              </div>
            </label>

            {/* Full Address */}

            <span className="block text-center my-4 text-sm text-foreground-light">
              Ou digite manualmente
            </span>
            <div className="flex flex-row gap-2">
              <label className="block w-full" htmlFor="address.street">
                <span className="text-foreground-light">Rua*</span>
                <ValidatorInput
                  name="address.street"
                  id="address.street"
                  type="text"
                  disabled={cepFetchStatus === "fetching"}
                  required
                  className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                  placeholder="Qual o nome da rua?"
                  value={getUserData().address?.street ?? ""}
                  onChange={(ev) =>
                    handleAddressChange("street", ev.target.value)
                  }
                />
              </label>
              <label
                className="block w-full max-w-1/3"
                htmlFor="address.number"
              >
                <span className="text-foreground-light">Número*</span>
                <ValidatorInput
                  name="address.number"
                  id="address.number"
                  type="text"
                  disabled={cepFetchStatus === "fetching"}
                  required
                  className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                  placeholder="Nº ou S/N?"
                  value={getUserData().address?.number ?? ""}
                  onChange={(ev) =>
                    handleAddressChange("number", ev.target.value)
                  }
                />
              </label>
            </div>
            <label className="block w-full" htmlFor="address.neighborhood">
              <span className="text-foreground-light">Bairro*</span>
              <ValidatorInput
                name="address.neighborhood"
                id="address.neighborhood"
                type="text"
                disabled={cepFetchStatus === "fetching"}
                required
                className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                placeholder="Qual bairro?"
                value={getUserData().address?.neighborhood ?? ""}
                onChange={(ev) =>
                  handleAddressChange("neighborhood", ev.target.value)
                }
              />
            </label>
            <label className="block w-full" htmlFor="address.city">
              <span className="text-foreground-light">Cidade*</span>
              <ValidatorInput
                name="address.city"
                id="address.city"
                type="text"
                disabled={cepFetchStatus === "fetching"}
                required
                className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                placeholder="Qual cidade?"
                value={getUserData().address?.city ?? ""}
                onChange={(ev) => handleAddressChange("city", ev.target.value)}
              />
            </label>
            <label className="block w-full" htmlFor="address.addr2">
              <span className="text-foreground-light">Complemento</span>
              <ValidatorInput
                name="address.addr2"
                id="address.addr2"
                type="text"
                disabled={cepFetchStatus === "fetching"}
                className="w-full px-2 py-1 border-2 border-border rounded-xl outline-none text-foreground-light placeholder:text-[1rem]"
                placeholder="Ex. Bloco A, Apto. 5"
                value={getUserData().address?.addr2 ?? ""}
                onChange={(ev) => handleAddressChange("addr2", ev.target.value)}
              />
            </label>
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="border-t-2 border-border pt-4 w-full flex items-center justify-between gap-4">
        <div>
          <div className="flex flex-row justify-between">
            <span className="text-sm font-light text-foreground-light">
              {items.reduce((p, c) => p + c.amount, 0)} itens
            </span>
            <span className="text-sm font-semibold text-foreground-light">
              {formatBRLCents(orderPrice)}
            </span>
          </div>
          <div className="flex flex-row justify-between">
            <span className="text-sm font-light text-foreground-light">
              Frete
            </span>
            <span className="text-sm font-semibold text-foreground-light">
              {formatBRLCents(shippingTax)}
            </span>
          </div>
          <span className="text-lg font-bold text-foreground-light float-right">
            Total: {formatBRLCents(orderPrice + shippingTax)}
          </span>
        </div>
        <button
          className="w-max py-4 px-6 rounded-3xl border-2 shadow-lg text-2xl font-bold cursor-pointer bg-primary border-primary-silence text-white disabled:cursor-not-allowed disabled:bg-primary-silence disabled:border-primary-silence disabled:text-white/50"
          disabled={isSubmitting}
        >
          Finalizar
        </button>
      </div>
    </ValidatorForm>
  );
}
