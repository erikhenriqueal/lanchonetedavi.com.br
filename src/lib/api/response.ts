export const ok = <T>(data: T, status: number = 200) =>
  Response.json({ data, error: null }, { status });

export const err = (message: string, status = 400) =>
  Response.json({ data: null, error: message }, { status });

export const rawOk = <T>(data: T, status: number = 200) => ({
  status,
  data,
  error: null,
});

export const rawErr = (message: string, status: number = 400) => ({
  status,
  data: null,
  error: message,
});
