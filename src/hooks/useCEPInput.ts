import { fetchCEP } from "@/lib/cep";

export interface Address {
  number: string | null;
  street: string | null;
  neighborhood: string | null;
  city: string | null;
  state: string | null;
}

export function useCEPInput() {
  const format = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "");
    const limitedDigits = digitsOnly.slice(0, 8);
    if (limitedDigits.length > 5) {
      return `${limitedDigits.slice(0, 5)}-${limitedDigits.slice(5)}`;
    }
    return limitedDigits;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setCEP: (v: string) => void,
  ) => setCEP(format(e.target.value));

  const handleBlur = async (
    e: React.FocusEvent<HTMLInputElement>,
    setCEP: (v: string) => void,
    setAddress: (v: { [key in keyof Address]: string }) => void,
    setCEPFetchStatus: (v: "idle" | "fetching" | "fetched" | "error") => void,
  ) => {
    const formattedCEP = format(e.target.value);
    setCEP(formattedCEP);

    setCEPFetchStatus("fetching");

    return fetchCEP(formattedCEP)
      .then((res) => {
        console.log(res);
        setCEPFetchStatus("fetched");
        if ("data" in res) {
          setAddress({ number: "", ...res.data });
          setCEPFetchStatus("idle");
        }

        if (res.code !== "0") {
          setCEPFetchStatus("error");
        }
      })
      .catch(() => {
        setCEPFetchStatus("error");
      });
  };

  return { format, handleChange, handleBlur };
}
