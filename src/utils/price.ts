const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** Formatea un precio en pesos colombianos: 90000 → "$ 90.000" */
export function formatPrice(value: number | null | undefined): string {
  return cop.format(Number(value ?? 0));
}
