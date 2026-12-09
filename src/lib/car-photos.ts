import hb20Prata from "@/assets/cars/hb20-prata.jpg";
import hb20sAzul from "@/assets/cars/hb20s-azul.jpg";
import onixVermelho from "@/assets/cars/onix-vermelho.webp";
import onixPlusCinza from "@/assets/cars/onix-plus-cinza.webp";
import argoBranco from "@/assets/cars/argo-branco.webp";
import cronosPreto from "@/assets/cars/cronos-preto.webp";
import poloAzul from "@/assets/cars/polo-azul.webp";
import virtusPrata from "@/assets/cars/virtus-prata.webp";
import mobiVermelho from "@/assets/cars/mobi-vermelho.webp";

// Fotos reais do estoque, indexadas pelo id do veículo (src/lib/cars.ts).
// Veículos sem foto usam a ilustração estilizada do CarArt.
export const CAR_PHOTOS: Record<string, string> = {
  "hb20-comfort-2022": hb20Prata,
  "hb20s-diamond-2022": hb20sAzul,
  "onix-lt-2022": onixVermelho,
  "onix-plus-premier-2023": onixPlusCinza,
  "argo-drive-2022": argoBranco,
  "cronos-precision-2023": cronosPreto,
  "polo-highline-2022": poloAzul,
  "virtus-comfortline-2021": virtusPrata,
  "mobi-like-2023": mobiVermelho,
};
