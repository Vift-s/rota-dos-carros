import { Link } from "@tanstack/react-router";
import type { Car } from "@/lib/cars";
import { kmFmt } from "@/lib/cars";
import { brl, simulate } from "@/lib/finance";
import { CarArt } from "./CarArt";

export function CarCard({ car }: { car: Car }) {
  const s = simulate({ preco: car.preco, entrada: car.preco * 0.3, meses: 48, perfil: "bom", seguro: false });
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition hover:-translate-y-1 hover:shadow-race">
      <Link to="/veiculo/$id" params={{ id: car.id }}><CarArt car={car} className="h-44" /></Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex justify-between text-xs font-semibold uppercase text-muted-foreground">
          <span>{car.marca} · {car.ano}</span><span>{kmFmt(car.km)}</span>
        </div>
        <h3 className="mt-2 font-display text-3xl tracking-wide">{car.modelo}</h3>
        <p className="text-sm text-muted-foreground">{car.versao} · {car.cambio}</p>
        <p className="mt-3 text-2xl font-bold">{brl(car.preco)}</p>
        <p className="text-sm text-muted-foreground">30% entrada + 48x de <span className="font-bold text-primary">{brl(s.parcela)}</span></p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link to="/veiculo/$id" params={{ id: car.id }} className="rounded-md border border-border py-2 text-center text-sm font-bold uppercase hover:border-primary">Detalhes</Link>
          <Link to="/simulador" search={{ carro: car.id }} className="rounded-md bg-secondary py-2 text-center text-sm font-bold uppercase text-secondary-foreground group-hover:bg-primary group-hover:text-primary-foreground">Simular</Link>
        </div>
      </div>
    </article>
  );
}
