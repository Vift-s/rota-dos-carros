import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CARS, getCar } from "@/lib/cars";
import { brl, pct, simulate, FEES, type Perfil } from "@/lib/finance";
import { waLink } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { WhatsIcon } from "@/components/site/Icons";

export const Route = createFileRoute("/simulador")({
  validateSearch: (s: Record<string, unknown>): { carro?: string } => (typeof s['carro'] === "string" ? { carro: s['carro'] } : {}),
  head: () => ({
    meta: [
      { title: "Simulador de financiamento de veículos | AutoPrime" },
      { name: "description", content: "Simule seu financiamento com taxa de juros, IOF, tarifas, seguro e CET, igual ao contrato do banco." },
      { property: "og:title", content: "Simulador de financiamento | AutoPrime" },
      { property: "og:description", content: "Descubra a parcela real do seu próximo carro." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Simulador,
});

const field = "w-full rounded-md border border-input bg-card px-3 py-2";
const PRAZOS = [12, 24, 36, 48, 60];

function Simulador() {
  const { carro } = Route.useSearch();
  const inicial = getCar(carro ?? "") ?? CARS[0];
  const [carId, setCarId] = useState(inicial?.id ?? "outro");
  const [preco, setPreco] = useState((inicial?.preco ?? 69900));
  const [entrada, setEntrada] = useState(Math.round((inicial?.preco ?? 69900) * 0.3));
  const [meses, setMeses] = useState(48);
  const [perfil, setPerfil] = useState<Perfil>("bom");
  const [seguro, setSeguro] = useState(false);
  const [verTabela, setVerTabela] = useState(false);

  const minEntrada = Math.round(preco * 0.2);
  const ok = entrada >= minEntrada && entrada < preco;
  const s = useMemo(() => simulate({ preco, entrada, meses, perfil, seguro }), [preco, entrada, meses, perfil, seguro]);
  const car = getCar(carId);

  const pickCar = (id: string) => {
    setCarId(id);
    const c = getCar(id);
    if (c) { setPreco(c.preco); setEntrada(Math.round(c.preco * 0.3)); }
  };

  const msg = `Olá! Fiz uma simulação no site:\nVeículo: ${car ? `${car.modelo} ${car.versao} ${car.ano}` : "outro"}\nValor: ${brl(preco)}\nEntrada: ${brl(entrada)}\n${meses}x de ${brl(s.parcela)}\nQuero seguir com a análise de crédito.`;

  return (
    <>
      <PageHero kicker="Simulador" title={<>Simule seu <span className="text-primary">financiamento</span></>} sub="Cálculo pela Tabela Price com taxa de juros, IOF, tarifa de cadastro, registro de contrato e CET — os mesmos itens do contrato do banco." />
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5 rounded-lg border border-border bg-card p-6">
          <label className="block text-sm font-semibold">Veículo
            <select value={carId} onChange={(e) => pickCar(e.target.value)} className={field + " mt-1"}>
              {CARS.map((c) => <option key={c.id} value={c.id}>{c.marca} {c.modelo} {c.versao} {c.ano} – {brl(c.preco)}</option>)}
              <option value="outro">Outro veículo (digitar valor)</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">Valor do veículo (R$)
            <input type="number" value={preco} disabled={carId !== "outro"} onChange={(e) => setPreco(+e.target.value)} className={field + " mt-1 disabled:opacity-70"} />
          </label>
          <label className="block text-sm font-semibold">Entrada: {brl(entrada)} <span className="font-normal text-muted-foreground">({pct(preco ? entrada / preco : 0)})</span>
            <input type="range" min={minEntrada} max={Math.round(preco * 0.9)} step={500} value={entrada} onChange={(e) => setEntrada(+e.target.value)} className="mt-2 w-full accent-primary" />
            <input type="number" value={entrada} onChange={(e) => setEntrada(+e.target.value)} className={field + " mt-2"} />
            {!ok && <span className="text-sm text-destructive">A entrada mínima é de 20% ({brl(minEntrada)}).</span>}
          </label>
          <div>
            <p className="text-sm font-semibold">Prazo</p>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {PRAZOS.map((p) => <Button variant="outline" key={p} type="button" onClick={() => setMeses(p)} className={`rounded-md border py-2 font-bold ${meses === p ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{p}x</Button>)}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Como está seu crédito? (score)</p>
            <div className="mt-2 grid grid-cols-3 gap-2 text-xs sm:text-sm">
              {([["otimo", "Ótimo (700+)"], ["bom", "Bom (500–700)"], ["regular", "Regular (<500)"]] as const).map(([v, l]) => (
                <Button variant="outline" key={v} type="button" onClick={() => setPerfil(v)} className={`rounded-md border py-2 font-semibold ${perfil === v ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{l}</Button>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={seguro} onChange={(e) => setSeguro(e.target.checked)} className="h-4 w-4 accent-primary" />Incluir seguro prestamista (quita a dívida em caso de morte ou invalidez)</label>
        </div>

        <div className="space-y-5">
          <div className="rounded-lg bg-secondary p-6 text-secondary-foreground shadow-race">
            <p className="text-sm uppercase opacity-70">Sua parcela</p>
            <p className="font-display text-5xl sm:text-7xl text-primary">{ok ? brl(s.parcela) : "—"}</p>
            <p className="opacity-80">{meses} parcelas fixas · 1ª parcela em 30 dias</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><p className="opacity-60">Taxa de juros</p><p className="font-bold">{pct(s.taxa)} a.m. · {pct(s.taxaAnual)} a.a.</p></div>
              <div><p className="opacity-60">CET</p><p className="font-bold">{pct(s.cet)} a.m. · {pct(s.cetAnual)} a.a.</p></div>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="font-display text-2xl">Composição do financiamento</h2>
            <dl className="mt-3 divide-y divide-border text-sm">
              {[
                ["Valor do veículo", brl(preco)],
                ["(-) Entrada", brl(entrada)],
                ["Valor liberado", brl(s.liberado)],
                ["Tarifa de cadastro", brl(FEES.cadastro)],
                ["Registro de contrato (Detran)", brl(FEES.registro)],
                ["Seguro prestamista", brl(s.seguroValor)],
                ["IOF", brl(s.iofValor)],
                ["Valor total financiado", brl(s.financiado)],
                ["Total de juros", brl(s.totalJuros)],
                ["Total das parcelas", brl(s.total)],
                ["Custo total (entrada + parcelas)", brl(s.custoTotal)],
              ].map(([k, v], i) => <div key={k} className={`flex justify-between py-2 ${[2, 7, 10].includes(i) ? "font-bold" : ""}`}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <Button variant="outline" onClick={() => setVerTabela(!verTabela)} className="mt-4 text-sm font-bold uppercase text-primary">{verTabela ? "Ocultar" : "Ver"} tabela de amortização</Button>
            {verTabela && (
              <div className="mt-3 max-h-72 overflow-auto rounded border border-border">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-muted"><tr>{["Nº", "Parcela", "Juros", "Amortização", "Saldo"].map((h) => <th key={h} className="p-2 text-left">{h}</th>)}</tr></thead>
                  <tbody>{s.tabela.map((r) => <tr key={r.n} className="border-t border-border"><td className="p-2">{r.n}</td><td className="p-2">{brl(r.parcela)}</td><td className="p-2">{brl(r.juros)}</td><td className="p-2">{brl(r.amort)}</td><td className="p-2">{brl(r.saldo)}</td></tr>)}</tbody>
                </table>
              </div>
            )}
          </div>
          <a href={waLink(msg)} target="_blank" rel="noreferrer" className={`flex items-center justify-center gap-2 rounded-md bg-whatsapp py-4 font-bold uppercase text-whatsapp-foreground ${ok ? "" : "pointer-events-none opacity-50"}`}><WhatsIcon />Enviar para análise de crédito</a>
          <p className="text-xs text-muted-foreground">Simulação ilustrativa. Taxas e condições sujeitas à aprovação de crédito pela instituição financeira. IOF calculado conforme Decreto 6.306/07 (0,38% + 0,0082% ao dia). CET conforme Resolução CMN 3.517/07.</p>
        </div>
      </section>
    </>
  );
}
