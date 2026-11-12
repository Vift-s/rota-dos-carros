import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CARS } from "@/lib/cars";
import { CarCard } from "@/components/site/CarCard";
import { PageHero } from "@/components/site/Layout";

export const Route = createFileRoute("/estoque")({
  head: () => ({
    meta: [
      { title: "Estoque de seminovos | AutoPrime Veículos" },
      { name: "description", content: "HB20, Onix, Argo, Polo, Creta, T-Cross, Strada e mais. Filtre por preço, categoria e câmbio." },
      { property: "og:title", content: "Estoque de seminovos | AutoPrime" },
      { property: "og:description", content: "Seminovos revisados com garantia de 1 ano." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Estoque,
});

const sel = "rounded-md border border-input bg-card px-3 py-2";

function Estoque() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todos");
  const [cambio, setCambio] = useState("Todos");
  const [max, setMax] = useState(160000);
  const [ord, setOrd] = useState("menor");
  const list = useMemo(() => CARS
    .filter((c) => `${c.marca} ${c.modelo} ${c.versao}`.toLowerCase().includes(q.toLowerCase()))
    .filter((c) => cat === "Todos" || c.categoria === cat)
    .filter((c) => cambio === "Todos" || c.cambio === cambio)
    .filter((c) => c.preco <= max)
    .sort((a, b) => ord === "menor" ? a.preco - b.preco : ord === "maior" ? b.preco - a.preco : ord === "km" ? a.km - b.km : b.ano - a.ano), [q, cat, cambio, max, ord]);

  return (
    <>
      <PageHero kicker="Estoque" title={<>Encontre seu <span className="text-primary">carro</span></>} sub="Todos revisados, com laudo cautelar aprovado e garantia de 1 ano." />
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-3 rounded-lg border border-border bg-card p-4 md:grid-cols-5">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: HB20, Onix…" className={sel + " md:col-span-2"} />
          <select value={cat} onChange={(e) => setCat(e.target.value)} className={sel}>{["Todos", "Hatch", "Sedan", "SUV", "Picape"].map((x) => <option key={x}>{x}</option>)}</select>
          <select value={cambio} onChange={(e) => setCambio(e.target.value)} className={sel}>{["Todos", "Manual", "Automático"].map((x) => <option key={x}>{x}</option>)}</select>
          <select value={ord} onChange={(e) => setOrd(e.target.value)} className={sel}>
            <option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="km">Menor km</option><option value="ano">Mais novo</option>
          </select>
          <label className="md:col-span-5 text-sm font-semibold">Até {max.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 })}
            <input type="range" min={50000} max={160000} step={5000} value={max} onChange={(e) => setMax(+e.target.value)} className="mt-1 w-full accent-primary" />
          </label>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{list.length} veículo(s) encontrado(s)</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CarCard key={c.id} car={c} />)}</div>
        {list.length === 0 && <p className="py-16 text-center text-muted-foreground">Nenhum carro com esses filtros. Tente ampliar a faixa de preço.</p>}
      </section>
    </>
  );
}
