// IVA rate per Mexican tax law (LIVA Art. 1)
export const IVA_RATE = 0.16;

// ISR retention on honorarios (LISR Art. 106) - applicable when payer is a legal entity
export const ISR_RETENTION_RATE = 0.1;

// IVA retention on honorarios: 2/3 of IVA (LIVA Art. 1-A)
export const IVA_RETENTION_RATE = (2 / 3) * IVA_RATE; // ≈ 10.6667%

export interface IVAResult {
  base: number;
  iva: number;
  total: number;
  ivaRate: number;
}

export interface HonorariosResult {
  honorario: number;
  iva: number;
  subtotal: number;
  isrRetencion: number;
  ivaRetencion: number;
  totalRetenciones: number;
  netoCobrar: number;
}

// --- IVA Calculators ---

export function calcularIVADesdeBase(base: number): IVAResult {
  const iva = base * IVA_RATE;
  const total = base + iva;
  return { base, iva, total, ivaRate: IVA_RATE };
}

export function calcularIVADesdeTotal(total: number): IVAResult {
  const base = total / (1 + IVA_RATE);
  const iva = total - base;
  return { base, iva, total, ivaRate: IVA_RATE };
}

// --- Honorarios Calculators ---

export function calcularHonorariosDesdeHonorario(
  honorario: number
): HonorariosResult {
  const iva = honorario * IVA_RATE;
  const subtotal = honorario + iva;
  const isrRetencion = honorario * ISR_RETENTION_RATE;
  const ivaRetencion = iva * (2 / 3);
  const totalRetenciones = isrRetencion + ivaRetencion;
  const netoCobrar = subtotal - totalRetenciones;
  return {
    honorario,
    iva,
    subtotal,
    isrRetencion,
    ivaRetencion,
    totalRetenciones,
    netoCobrar,
  };
}

// Inverse: given net to receive, calculate the required honorario
// netoCobrar = honorario * (1 + IVA_RATE - ISR_RETENTION_RATE - IVA_RETENTION_RATE)
export function calcularHonorariosDesdeNeto(
  neto: number
): HonorariosResult {
  const factor =
    1 + IVA_RATE - ISR_RETENTION_RATE - IVA_RETENTION_RATE;
  const honorario = neto / factor;
  return calcularHonorariosDesdeHonorario(honorario);
}

// --- Formatting ---

export function formatMXN(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercent(rate: number): string {
  return `${(rate * 100).toFixed(2).replace(/\.00$/, "")}%`;
}
