export type Car = {
  id: string; marca: string; modelo: string; versao: string; ano: number; km: number; preco: number;
  cambio: "Manual" | "Automático"; combustivel: string; categoria: "Hatch" | "Sedan" | "SUV" | "Picape"; cor: string; hue: number;
  itens: string[];
};
const c = (id: string, marca: string, modelo: string, versao: string, ano: number, km: number, preco: number, cambio: Car["cambio"], categoria: Car["categoria"], cor: string, hue: number, itens: string[], combustivel = "Flex"): Car =>
  ({ id, marca, modelo, versao, ano, km, preco, cambio, combustivel, categoria, cor, hue, itens });

export const CARS: Car[] = [
  c("hb20-comfort-2022", "Hyundai", "HB20", "1.0 Comfort", 2022, 31000, 69900, "Manual", "Hatch", "Prata", 250, ["Ar-condicionado", "Direção elétrica", "Multimídia 8\"", "Câmera de ré"]),
  c("hb20s-diamond-2022", "Hyundai", "HB20S", "1.0 TGDI Diamond", 2022, 27000, 92900, "Automático", "Sedan", "Azul", 255, ["Turbo", "Bancos em couro", "Carregador por indução"]),
  c("onix-lt-2022", "Chevrolet", "Onix", "1.0 LT", 2022, 35000, 72900, "Manual", "Hatch", "Vermelho", 27, ["Wi-Fi nativo", "MyLink", "Controle de tração"]),
  c("onix-plus-premier-2023", "Chevrolet", "Onix Plus", "1.0 Turbo Premier", 2023, 14000, 104900, "Automático", "Sedan", "Cinza", 260, ["Turbo", "Partida por botão", "Alerta de ponto cego"]),
  c("argo-drive-2022", "Fiat", "Argo", "1.0 Drive", 2022, 29000, 68900, "Manual", "Hatch", "Branco", 90, ["Multimídia 7\"", "Volante multifuncional", "Sensor de ré"]),
  c("cronos-precision-2023", "Fiat", "Cronos", "1.3 Precision", 2023, 21000, 89900, "Automático", "Sedan", "Preto", 260, ["Câmbio CVT", "Porta-malas 525L", "Ar digital"]),
  c("polo-highline-2022", "Volkswagen", "Polo", "1.0 TSI Highline", 2022, 33000, 96900, "Automático", "Hatch", "Azul", 240, ["Turbo", "Active Info Display", "Faróis full LED"]),
  c("virtus-comfortline-2021", "Volkswagen", "Virtus", "1.0 TSI Comfortline", 2021, 46000, 89900, "Automático", "Sedan", "Prata", 250, ["Turbo", "Piloto automático", "App-Connect"]),
  c("mobi-like-2023", "Fiat", "Mobi", "1.0 Like", 2023, 12000, 56900, "Manual", "Hatch", "Vermelho", 27, ["Econômico", "Ar-condicionado", "Direção hidráulica"]),
];
export const getCar = (id: string) => CARS.find((x) => x.id === id);
export const kmFmt = (n: number) => n.toLocaleString("pt-BR") + " km";
