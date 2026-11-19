import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { brl } from "@/lib/finance";
import { waLink } from "@/lib/site";
import { PageHero } from "@/components/site/Layout";
import { WhatsIcon } from "@/components/site/Icons";

export const Route = createFileRoute("/avaliar")({
  head: () => ({
    meta: [
      { title: "Avalie seu usado | AutoPrime Veículos" },
      { name: "description", content: "Descubra quanto vale seu carro e use como entrada no seu próximo seminovo." },
      { property: "og:title", content: "Avalie seu usado | AutoPrime" },
      { property: "og:description", content: "Estimativa gratuita em 1 minuto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Avaliar,
});

const field = "w-full rounded-md border border-input bg-card px-3 py-2";
const BASE: Record<string, number> = { Hatch: 72000, Sedan: 88000, SUV: 115000, Picape: 105000 };
const ESTADO: Record<string, number> = { Excelente: 1, Bom: 0.93, Regular: 0.82 };

function Avaliar() {
  const [step, setStep] = useState(1);
  const [f, setF] = useState({ marca: "", modelo: "", ano: "2019", km: "60000", tipo: "Hatch", estado: "Bom", nome: "", tel: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const idade = Math.max(2026 - +f.ano, 0);
  const valor = (BASE[f.tipo] ?? 72000) * Math.pow(0.9, idade) * (ESTADO[f.estado] ?? 0.93) * Math.max(1 - (+f.km / 10000) * 0.008, 0.6) * 0.88;

  return (
    <>
      <PageHero kicker="Troca" title={<>Quanto vale seu <span className="text-primary">usado?</span></>} sub="Responda em 3 passos e receba uma estimativa. A proposta final é feita após vistoria presencial gratuita." />
      <section className="mx-auto max-w-2xl px-6 py-12">
        <div className="mb-6 flex gap-2">{[1, 2, 3].map((n) => <div key={n} className={`h-2 flex-1 rounded ${step >= n ? "bg-primary" : "bg-muted"}`} />)}</div>
        <form className="space-y-4 rounded-lg border border-border bg-card p-6" onSubmit={(e) => { e.preventDefault(); setStep(step + 1); }}>
          {step === 1 && (<>
            <h2 className="font-display text-3xl">1. Seu carro</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Marca (ex: Volkswagen)" value={f.marca} onChange={set("marca")} className={field} />
              <input required placeholder="Modelo (ex: Gol 1.0)" value={f.modelo} onChange={set("modelo")} className={field} />
              <select value={f.ano} onChange={set("ano")} className={field}>{Array.from({ length: 15 }, (_, i) => 2025 - i).map((a) => <option key={a}>{a}</option>)}</select>
              <select value={f.tipo} onChange={set("tipo")} className={field}>{Object.keys(BASE).map((t) => <option key={t}>{t}</option>)}</select>
            </div>
          </>)}
          {step === 2 && (<>
            <h2 className="font-display text-3xl">2. Condição</h2>
            <label className="block text-sm font-semibold">Quilometragem<input type="number" required value={f.km} onChange={set("km")} className={field + " mt-1"} /></label>
            <div className="grid grid-cols-3 gap-2">{Object.keys(ESTADO).map((e) => <Button variant="outline" type="button" key={e} onClick={() => setF({ ...f, estado: e })} className={`rounded-md border py-3 font-bold ${f.estado === e ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{e}</Button>)}</div>
          </>)}
          {step === 3 && (<>
            <h2 className="font-display text-3xl">3. Seus dados</h2>
            <input required placeholder="Seu nome" value={f.nome} onChange={set("nome")} className={field} />
            <input required placeholder="WhatsApp com DDD" value={f.tel} onChange={set("tel")} className={field} />
          </>)}
          {step === 4 && (
            <div className="text-center">
              <p className="text-sm uppercase text-muted-foreground">Estimativa para seu {f.marca} {f.modelo} {f.ano}</p>
              <p className="mt-2 font-display text-3xl sm:text-5xl text-primary">{brl(valor * 0.95)} – {brl(valor * 1.05)}</p>
              <p className="mt-3 text-sm text-muted-foreground">Valor de referência para troca. A proposta final é feita após vistoria.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a href={waLink(`Olá, sou ${f.nome}. Quero agendar a vistoria do meu ${f.marca} ${f.modelo} ${f.ano}, ${f.km} km, estado ${f.estado}. Estimativa do site: ${brl(valor)}.`)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-md bg-whatsapp py-3 font-bold uppercase text-whatsapp-foreground"><WhatsIcon />Agendar vistoria</a>
                <Link to="/estoque" className="rounded-md bg-primary py-3 font-bold uppercase text-primary-foreground">Escolher meu novo carro</Link>
              </div>
              <Button variant="outline" type="button" onClick={() => setStep(1)} className="mt-4 text-sm underline">Avaliar outro carro</Button>
            </div>
          )}
          {step < 4 && (
            <div className="flex justify-between pt-2">
              {step > 1 ? <Button variant="outline" type="button" onClick={() => setStep(step - 1)} className="font-bold uppercase">← Voltar</Button> : <span />}
              <Button variant="outline" className="rounded-md bg-primary px-6 py-3 font-bold uppercase text-primary-foreground">{step === 3 ? "Ver avaliação" : "Continuar"}</Button>
            </div>
          )}
        </form>
      </section>
    </>
  );
}
