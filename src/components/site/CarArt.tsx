import type { Car } from "@/lib/cars";
import { CAR_PHOTOS } from "@/lib/car-photos";

// Foto real do veículo quando existir; caso contrário, ilustração estilizada colorida conforme o anúncio.
export function CarArt({ car, className = "" }: { car: Car; className?: string }) {
  const photo = CAR_PHOTOS[car.id];
  const badge = (
    <span className="absolute left-3 top-3 rounded bg-primary px-2 py-0.5 text-xs font-bold uppercase text-primary-foreground">{car.categoria}</span>
  );

  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-muted ${className}`}>
        <img src={photo} alt={`${car.marca} ${car.modelo} ${car.versao} ${car.cor}`} loading="lazy" className="h-full w-full object-cover" />
        {badge}
      </div>
    );
  }

  const body = car.categoria === "Picape"
    ? "M20 70 L40 70 L60 45 L130 42 L150 60 L230 60 L232 82 L20 82 Z"
    : car.categoria === "SUV"
    ? "M18 72 L35 50 L80 34 L170 34 L205 55 L232 62 L234 84 L18 84 Z"
    : car.categoria === "Sedan"
    ? "M15 74 L45 58 L85 40 L160 40 L195 58 L235 64 L236 84 L15 84 Z"
    : "M20 74 L45 56 L85 38 L160 38 L200 62 L228 66 L230 84 L20 84 Z";
  return (
    <div className={`relative overflow-hidden bg-secondary ${className}`} style={{ background: `linear-gradient(135deg, oklch(0.25 0.02 ${car.hue}), oklch(0.16 0.01 260))` }}>
      <div className="race-stripe absolute bottom-0 left-0 right-0 h-1 opacity-70" />
      <svg viewBox="0 0 250 110" className="absolute inset-0 m-auto h-full w-full p-4">
        <ellipse cx="125" cy="94" rx="110" ry="6" fill="black" opacity="0.35" />
        <path d={body} fill={`oklch(0.62 0.12 ${car.hue})`} stroke="oklch(0.95 0 0 / 0.4)" strokeWidth="1" />
        <path d="M90 44 L155 44 L180 58 L70 58 Z" fill="oklch(0.85 0.03 230 / 0.55)" />
        <circle cx="65" cy="84" r="13" fill="oklch(0.15 0 0)" /><circle cx="65" cy="84" r="6" fill="oklch(0.7 0 0)" />
        <circle cx="190" cy="84" r="13" fill="oklch(0.15 0 0)" /><circle cx="190" cy="84" r="6" fill="oklch(0.7 0 0)" />
      </svg>
      {badge}
    </div>
  );
}
