import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Wrench, Repeat, BadgePercent, Star } from "lucide-react";
import hero from "@/assets/hero-car.jpg";
import { CARS, getCar } from "@/lib/cars";
import { CarCard } from "@/components/site/CarCard";
const DESTAQUES = ["hb20-comfort-2022", "hb20s-diamond-2022", "onix-plus-premier-2023", "argo-drive-2022", "cronos-precision-2023", "polo-highline-2022"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AutoPrime Veículos | Seu próximo carro cabe no seu bolso" },
      { name: "description", content: "Seminovos revisados como HB20, Onix, Argo e Polo, financiamento facilitado e troca justa do seu usado." },
      { property: "og:title", content: "AutoPrime Veículos" },
      { property: "og:description", content: "Seminovos revisados com parcelas que cabem no seu bolso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const perks = [
  [BadgePercent, "Entrada facilitada", "A partir de 20% e saldo em até 60x."],
  [ShieldCheck, "Garantia de 1 ano", "Motor e câmbio cobertos em todos os seminovos."],
  [Repeat, "Avaliação justa", "Seu usado vale como entrada, com preço de mercado."],
  [Wrench, "Revisão de 120 itens", "Cada carro passa por inspeção completa."],
] as const;

const depo = [
  ["Mariana S.", "Troquei meu Gol no HB20 e a parcela ficou menor do que eu pagava de aluguel de carro. Atendimento nota 10!"],
  ["Ricardo P.", "Aprovaram meu financiamento no mesmo dia. Simulação no site bateu certinho com o contrato."],
  ["Juliana e Pedro", "Compramos o Cronos pra família, o porta-malas cabe tudo. Carro impecável e com garantia."],
];

const faq = [
  ["Posso financiar com nome negativado?", "Trabalhamos com vários bancos parceiros. Faça a simulação e um consultor analisa seu caso."],
  ["Meu usado pode ser a entrada?", "Sim! Avaliamos seu carro na hora e o valor abate da entrada ou do financiamento."],
  ["Quais documentos preciso?", "RG, CPF, comprovante de residência e de renda. Autônomos podem usar extrato bancário."],
  ["Os carros têm garantia?", "Todos têm 1 ano de garantia de motor e câmbio, além de laudo cautelar aprovado."],
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={hero} alt="SUV em frente à concessionária" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
          <p className="mb-4 inline-block -skew-x-12 bg-primary px-3 py-1 text-sm font-bold uppercase tracking-widest text-primary-foreground">Feirão do mês</p>
          <h1 className="font-display text-6xl leading-none text-hero md:text-8xl">Seu próximo carro<br />cabe no seu bolso</h1>
          <p className="mt-6 max-w-lg text-lg text-hero/85">Seminovos revisados, garantia de 1 ano e financiamento em até 60x. Sem enrolação.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/estoque" className="rounded-md bg-primary px-6 py-3 font-bold uppercase text-primary-foreground shadow-race">Ver estoque</Link>
            <Link to="/simulador" className="rounded-md bg-hero px-6 py-3 font-bold uppercase text-secondary">Simular financiamento</Link>
            <Link to="/avaliar" className="rounded-md border-2 border-hero px-6 py-3 font-bold uppercase text-hero">Avaliar meu usado</Link>
          </div>
        </div>
        <div className="race-stripe h-2" />
      </section>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 text-center md:grid-cols-4">
          {[["+3.500", "carros vendidos"], ["12", "bancos parceiros"], ["4,9★", "nota no Google"], ["15 anos", "de mercado"]].map(([n, l]) => (
            <div key={l}><p className="font-display text-4xl text-primary">{n}</p><p className="text-sm uppercase text-muted-foreground">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-5xl">Destaques do <span className="text-primary">estoque</span></h2>
          <Link to="/estoque" className="font-bold uppercase text-primary hover:underline">Ver todos os {CARS.length} carros →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTAQUES.map((id) => getCar(id)!).map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </section>

      <section className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-4">
          {perks.map(([Icon, t, d]) => (
            <div key={t}>
              <Icon className="h-10 w-10 text-primary" />
              <h3 className="mt-3 font-display text-2xl tracking-wide">{t}</h3>
              <p className="mt-1 text-secondary-foreground/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        <Link to="/simulador" className="group rounded-lg bg-primary p-8 text-primary-foreground shadow-race">
          <h3 className="font-display text-4xl">Simule seu financiamento</h3>
          <p className="mt-2 opacity-90">Taxa, IOF, tarifas e CET calculados como no contrato do banco.</p>
          <span className="mt-6 inline-block font-bold uppercase group-hover:underline">Simular agora →</span>
        </Link>
        <Link to="/avaliar" className="group rounded-lg border-2 border-secondary p-8">
          <h3 className="font-display text-4xl">Quanto vale seu usado?</h3>
          <p className="mt-2 text-muted-foreground">Receba uma estimativa em 1 minuto e use como entrada.</p>
          <span className="mt-6 inline-block font-bold uppercase text-primary group-hover:underline">Avaliar meu carro →</span>
        </Link>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-5xl">Quem comprou, <span className="text-primary">recomenda</span></h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {depo.map(([n, t]) => (
              <blockquote key={n} className="rounded-lg bg-card p-6">
                <div className="flex text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
                <p className="mt-3">“{t}”</p>
                <footer className="mt-4 font-bold">{n}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center font-display text-5xl">Dúvidas <span className="text-primary">frequentes</span></h2>
        <div className="mt-8 space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="group rounded-lg border border-border bg-card p-5">
              <summary className="cursor-pointer list-none font-bold">{q}<span className="float-right text-primary group-open:rotate-45 transition">+</span></summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
