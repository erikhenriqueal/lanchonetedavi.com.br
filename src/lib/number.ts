export function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function formatBRLCents(amount: number): `R$${string}` {
  return `R$${(amount / 100).toLocaleString("pt-br", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function limit(num: number, min: number, max: number) {
  return num > max ? max : num < min ? min : num;
}