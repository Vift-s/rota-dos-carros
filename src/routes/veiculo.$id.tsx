import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { getCar, kmFmt, CARS } from "@/lib/cars";
import { brl, simulate } from "@/lib/finance";
import { waLink } from "@/lib/site";
import { CarArt } from "@/components/site/CarArt";
import { CarCard } from "@/components/site/CarCard";
import { WhatsIcon } from "@/components/site/Icons";

export const Route = createFileRoute("/veiculo/$id")({
  loader: ({ params }) => {
    const car = getCar(params.id);
    if (!car) throw notFound();
    return { car };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.car.marca} ${loaderData.car.modelo} ${loaderData.car.versao} ${loaderData.car.ano} | AutoPrime` : "Veículo indisponível | AutoPrime";
    const d = loaderData ? `${loaderData.car.modelo} ${loaderData.car.ano}, ${kmFmt(loaderData.car.km)}, por ${brl(loaderData.car.preco)}. Financie em até 60x.` : "Veículo não encontrado.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: Veiculo,
});

function Veiculo() {
  const { car } = Route.useLoaderData();
  const s = simulate({ preco: car.preco, entrada: car.preco * 0.3, meses: 48, perfil: "bom", seguro: false });
  const specs = [["Ano", car.ano], ["Quilometragem", kmFmt(car.km)], ["Câmbio", car.cambio], ["Combustível", car.combustivel], ["Cor", car.cor], ["Categoria", car.categoria]];
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Link to="/estoque" className="text-sm font-bold uppercase text-primary">← Voltar ao estoque</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <CarArt car={car} className="h-80 rounded-lg" />
          <h1 className="mt-6 font-display text-6xl">{car.marca} {car.modelo}</h1>
          <p className="text-lg text-muted-foreground">{car.versao}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {specs.map(([k, v]) => <div key={k} className="rounded-lg border border-border bg-card p-4"><dt className="text-xs uppercase text-muted-foreground">{k}</dt><dd className="font-bold">{v}</dd></div>)}
          </dl>
          <h2 className="mt-8 font-display text-3xl">Itens de destaque</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[...car.itens, "Laudo cautelar aprovado", "Garantia de 1 ano", "Manual e chave reserva"].map((i) => <li key={i} className="flex gap-2"><Check className="h-5 w-5 text-primary" />{i}</li>)}
          </ul>
        </div>
        <aside className="h-fit rounded-lg border border-border bg-card p-6 shadow-race lg:sticky lg:top-28">
          <p className="text-sm uppercase text-muted-foreground">Preço à vista</p>
          <p className="font-display text-5xl">{brl(car.preco)}</p>
          <p className="mt-2 text-sm">Entrada de {brl(car.preco * 0.3)} + 48x de <b className="text-primary">{brl(s.parcela)}</b></p>
          <p className="text-xs text-muted-foreground">Taxa {(s.taxa * 100).toFixed(2)}% a.m. · CET {(s.cet * 100).toFixed(2)}% a.m. · sujeito a análise</p>
          <div className="mt-6 grid gap-3">
            <Link to="/simulador" search={{ carro: car.id }} className="rounded-md bg-primary py-3 text-center font-bold uppercase text-primary-foreground">Simular financiamento</Link>
            <Link to="/avaliar" className="rounded-md border-2 border-secondary py-3 text-center font-bold uppercase">Dar meu usado na troca</Link>
            <a href={waLink(`Olá! Tenho interesse no ${car.marca} ${car.modelo} ${car.versao} ${car.ano} (${brl(car.preco)}).`)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-md bg-whatsapp py-3 font-bold uppercase text-whatsapp-foreground"><WhatsIcon />Falar com vendedor</a>
          </div>
        </aside>
      </div>
      <h2 className="mt-16 font-display text-4xl">Você também pode <span className="text-primary">gostar</span></h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CARS.filter((c) => c.categoria === car.categoria && c.id !== car.id).slice(0, 3).map((c) => <CarCard key={c.id} car={c} />)}
      </div>
    </section>
  );
}
