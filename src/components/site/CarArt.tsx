import type { Car } from "@/lib/cars";
import { CAR_PHOTOS } from "@/lib/car-photos";

export function CarArt({ car, className = "" }: { car: Car; className?: string }) {
  const photo = CAR_PHOTOS[car.modelo];
  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      <img src={photo?.url} alt={`${car.marca} ${car.modelo} — foto real de referência do modelo`} loading="lazy" className="h-full w-full object-contain" />
      <span className="absolute left-3 top-3 rounded bg-primary px-2 py-0.5 text-xs font-bold uppercase text-primary-foreground">{car.categoria}</span>
      <span className="absolute bottom-1 right-2 bg-card/90 px-1 text-[10px] text-muted-foreground">Foto de referência</span>
    </div>
  );
}
