export interface Location {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
}

export type CEPResponse =
  | {
      code: "0";
      data: Location & { cep: string };
    }
  | {
      code: `${number}`;
      error: string;
    };

export async function fetchCEP(cep: string): Promise<CEPResponse> {
  const clean = cep.replace(/\D/g, "");
  if (clean.length !== 8)
    return {
      code: "1",
      error: "Formato inválido de CEP. Por favor, insira 8 dígitos.",
    };

  const res = await fetch(`https://viacep.com.br/ws/${clean}/json/`);

  if (!res.ok)
    return {
      code: "2",
      error: "Erro ao buscar CEP.",
    };

  const data = await res.json();

  if (data.erro)
    return {
      code: "3",
      error: data.erro,
    };

  return {
    code: "0",
    data: {
      cep: data.cep,
      street: data.logradouro,
      neighborhood: data.bairro,
      city: data.localidade,
      state: data.uf,
    },
  };
}
