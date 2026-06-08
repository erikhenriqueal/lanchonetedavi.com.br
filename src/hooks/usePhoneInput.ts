export function parsePhone(formated: string): `${number}` {
  return formated.replace(/\D/g, "") as `${number}`;
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits.length) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function usePhoneInput() {
  const handleChange = (newValue: string, setValue: (v: string) => void) => {
    setValue(formatPhone(newValue));
  };

  return { handleChange };
}
