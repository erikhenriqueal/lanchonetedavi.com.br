import { fetchCEP, type Location } from "@/lib/cep";

export type FullAddress = Location & {
  number: string;
  addr2: string;
};

export type Address = Partial<FullAddress>;

export function useCEPInput() {
  const format = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "");
    const limitedDigits = digitsOnly.slice(0, 8);
    if (limitedDigits.length > 5) {
      return `${limitedDigits.slice(0, 5)}-${limitedDigits.slice(5)}`;
    }
    return limitedDigits;
  };

  const handleChange = (value: string, setCEP: (v: string) => void) =>
    setCEP(format(value));

  const handleBlur = async (
    value: string,
    setCEP: (newState: string) => void,
    setAddress: (newState: FullAddress) => void,
    setCEPFetchStatus: (v: "idle" | "fetching" | "fetched" | "error") => void,
  ) => {
    const formattedCEP = format(value);
    setCEP(formattedCEP);

    setCEPFetchStatus("fetching");

    return fetchCEP(formattedCEP)
      .then((res) => {
        setCEPFetchStatus("fetched");
        if ("data" in res) {
          setAddress({ number: "", addr2: "", ...res.data });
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
