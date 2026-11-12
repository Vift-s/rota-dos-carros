// Simulação de financiamento de veículos (Tabela Price), com custos reais de mercado.
export const FEES = { cadastro: 899, registro: 290 };
export const IOF_FIXO = 0.0038;
export const IOF_DIARIO = 0.000082; // pessoa física, teto de 365 dias

export type Perfil = "otimo" | "bom" | "regular";
const BASE_RATE: Record<Perfil, number> = { otimo: 0.0139, bom: 0.0169, regular: 0.0209 };

/** Taxa mensal: menor quanto maior a entrada; prazos longos têm acréscimo. */
export function monthlyRate(perfil: Perfil, entradaPct: number, meses: number) {
  let r = BASE_RATE[perfil];
  if (entradaPct >= 0.5) r -= 0.002;
  else if (entradaPct >= 0.3) r -= 0.001;
  if (meses > 48) r += 0.0012;
  return Math.round(r * 10000) / 10000;
}

export function pmt(principal: number, rate: number, n: number) {
  if (rate === 0) return principal / n;
  return (principal * rate) / (1 - Math.pow(1 + rate, -n));
}

export function iof(principal: number, meses: number) {
  const dias = Math.min(meses * 30, 365);
  return principal * (IOF_FIXO + IOF_DIARIO * dias);
}

/** CET mensal: taxa que iguala o valor líquido liberado às parcelas. */
export function cetMensal(liberado: number, parcela: number, n: number) {
  let lo = 0, hi = 0.2;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (pmt(liberado, mid, n) > parcela) hi = mid; else lo = mid;
  }
  return (lo + hi) / 2;
}

export function simulate(opts: { preco: number; entrada: number; meses: number; perfil: Perfil; seguro: boolean }) {
  const { preco, entrada, meses, perfil, seguro } = opts;
  const liberado = Math.max(preco - entrada, 0);
  const entradaPct = preco > 0 ? entrada / preco : 0;
  const taxa = monthlyRate(perfil, entradaPct, meses);
  const tarifas = FEES.cadastro + FEES.registro;
  const seguroValor = seguro ? liberado * 0.035 : 0;
  const base = liberado + tarifas + seguroValor;
  const iofValor = iof(base, meses);
  const financiado = base + iofValor;
  const parcela = pmt(financiado, taxa, meses);
  const total = parcela * meses;
  const cet = cetMensal(liberado, parcela, meses);
  let saldo = financiado;
  const tabela = Array.from({ length: meses }, (_, i) => {
    const juros = saldo * taxa;
    const amort = parcela - juros;
    saldo = Math.max(saldo - amort, 0);
    return { n: i + 1, parcela, juros, amort, saldo };
  });
  return {
    liberado, taxa, taxaAnual: Math.pow(1 + taxa, 12) - 1, tarifas, seguroValor, iofValor,
    financiado, parcela, total, totalJuros: total - financiado, cet, cetAnual: Math.pow(1 + cet, 12) - 1,
    custoTotal: total + entrada, tabela,
  };
}

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const pct = (v: number) => (v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 2, minimumFractionDigits: 2 }) + "%";
