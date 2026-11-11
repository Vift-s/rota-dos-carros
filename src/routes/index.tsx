import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AutoPrime Veículos | Seu próximo carro cabe no seu bolso" },
      { name: "description", content: "Seminovos revisados, financiamento facilitado e troca justa. Encontre o carro ideal para sua família." },
      { property: "og:title", content: "AutoPrime Veículos" },
      { property: "og:description", content: "Seminovos revisados com parcelas que cabem no seu bolso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const cars = [
  { name: "Hatch Compacto 1.0", year: "2022", km: "28.000 km", price: "R$ 64.900", parcela: "R$ 1.290" },
  { name: "Sedan Médio 1.6", year: "2021", km: "41.000 km", price: "R$ 89.900", parcela: "R$ 1.790" },
  { name: "SUV Compacto Turbo", year: "2023", km: "15.000 km", price: "R$ 119.900", parcela: "R$ 2.390" },
  { name: "Picape Média Diesel", year: "2020", km: "62.000 km", price: "R$ 139.900", parcela: "R$ 2.790" },
  { name: "Hatch Premium 1.4", year: "2022", km: "22.000 km", price: "R$ 79.900", parcela: "R$ 1.590" },
  { name: "SUV Família 7 lug.", year: "2021", km: "48.000 km", price: "R$ 154.900", parcela: "R$ 3.090" },
];

const perks = [
  ["Entrada facilitada", "A partir de 20% e saldo em até 60x."],
  ["Garantia de 1 ano", "Motor e câmbio cobertos em todos os seminovos."],
  ["Avaliação justa", "Pegamos seu usado na troca com preço de mercado."],
  ["Revisão de 120 itens", "Cada carro passa por inspeção completa."],
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-display text-3xl tracking-wide">AUTO<span className="text-primary">PRIME</span></span>
          <nav className="hidden gap-8 text-sm font-semibold uppercase tracking-wider md:flex">
            <a href="#estoque" className="hover:text-primary">Estoque</a>
            <a href="#vantagens" className="hover:text-primary">Vantagens</a>
            <a href="#contato" className="hover:text-primary">Contato</a>
          </nav>
          <a href="#contato" className="rounded-md bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground">Simular</a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <img src={hero} alt="SUV em frente à concessionária" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-6xl px-6 py-32 md:py-44">
          <p className="mb-4 inline-block -skew-x-12 bg-primary px-3 py-1 text-sm font-bold uppercase tracking-widest text-primary-foreground">Feirão do mês</p>
          <h1 className="font-display text-6xl leading-none text-hero md:text-8xl">Seu próximo carro<br />cabe no seu bolso</h1>
          <p className="mt-6 max-w-lg text-lg text-hero/85">Seminovos revisados, garantia de 1 ano e parcelas a partir de R$ 1.290. Sem enrolação.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#estoque" className="rounded-md bg-primary px-6 py-3 font-bold uppercase text-primary-foreground shadow-race">Ver estoque</a>
            <a href="#contato" className="rounded-md border-2 border-hero px-6 py-3 font-bold uppercase text-hero">Avaliar meu usado</a>
          </div>
        </div>
        <div className="race-stripe h-2" />
      </section>

      <section id="estoque" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-5xl">Destaques do <span className="text-primary">estoque</span></h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((c) => (
            <article key={c.name} className="group rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-race">
              <div className="flex justify-between text-xs font-semibold uppercase text-muted-foreground">
                <span>{c.year}</span><span>{c.km}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl tracking-wide">{c.name}</h3>
              <p className="mt-4 text-2xl font-bold">{c.price}</p>
              <p className="text-sm text-muted-foreground">ou 48x de <span className="font-bold text-primary">{c.parcela}</span></p>
              <a href="#contato" className="mt-5 block rounded-md bg-secondary py-2 text-center font-bold uppercase text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground">Tenho interesse</a>
            </article>
          ))}
        </div>
      </section>

      <section id="vantagens" className="bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-4">
          {perks.map(([t, d], i) => (
            <div key={t}>
              <span className="font-display text-5xl text-primary">0{i + 1}</span>
              <h3 className="mt-2 font-display text-2xl tracking-wide">{t}</h3>
              <p className="mt-1 text-secondary-foreground/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="font-display text-5xl">Simule seu <span className="text-primary">financiamento</span></h2>
        <p className="mt-3 text-muted-foreground">Deixe seus dados e um consultor responde em minutos pelo WhatsApp.</p>
        <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); alert("Recebemos seu contato!"); }}>
          <input required placeholder="Seu nome" className="rounded-md border border-input bg-card px-4 py-3" />
          <input required placeholder="WhatsApp" className="rounded-md border border-input bg-card px-4 py-3" />
          <input placeholder="Carro de interesse" className="rounded-md border border-input bg-card px-4 py-3 sm:col-span-2" />
          <button className="rounded-md bg-primary py-3 font-bold uppercase text-primary-foreground shadow-race sm:col-span-2">Quero minha simulação</button>
        </form>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 AutoPrime Veículos · Av. Exemplo, 1000 · (11) 0000-0000
      </footer>
    </div>
  );
}
