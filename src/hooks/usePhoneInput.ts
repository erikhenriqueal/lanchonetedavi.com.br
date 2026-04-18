export function usePhoneInput() {
  const format = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (!digits.length) return "";
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10)
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setValue: (v: string) => void,
    setRaw: (v: string) => void,
  ) => {
    const raw = e.target.value.replace(/\D/g, "");
    setRaw(raw);
    setValue(format(e.target.value));
  };

  return { format, handleChange };
}
