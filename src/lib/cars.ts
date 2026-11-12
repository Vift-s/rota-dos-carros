export type Car = {
  id: string; marca: string; modelo: string; versao: string; ano: number; km: number; preco: number;
  cambio: "Manual" | "Automático"; combustivel: string; categoria: "Hatch" | "Sedan" | "SUV" | "Picape"; cor: string; hue: number;
  itens: string[];
};
const c = (id: string, marca: string, modelo: string, versao: string, ano: number, km: number, preco: number, cambio: Car["cambio"], categoria: Car["categoria"], cor: string, hue: number, itens: string[], combustivel = "Flex"): Car =>
  ({ id, marca, modelo, versao, ano, km, preco, cambio, combustivel, categoria, cor, hue, itens });

export const CARS: Car[] = [
  c("hb20-comfort-2022", "Hyundai", "HB20", "1.0 Comfort", 2022, 31000, 69900, "Manual", "Hatch", "Prata", 250, ["Ar-condicionado", "Direção elétrica", "Multimídia 8\"", "Câmera de ré"]),
  c("hb20-platinum-2023", "Hyundai", "HB20", "1.0 TGDI Platinum", 2023, 18000, 94900, "Automático", "Hatch", "Branco", 90, ["Turbo", "Painel digital", "Teto bicolor", "6 airbags"]),
  c("hb20s-diamond-2022", "Hyundai", "HB20S", "1.0 TGDI Diamond", 2022, 27000, 92900, "Automático", "Sedan", "Azul", 255, ["Turbo", "Bancos em couro", "Carregador por indução"]),
  c("onix-lt-2022", "Chevrolet", "Onix", "1.0 LT", 2022, 35000, 72900, "Manual", "Hatch", "Vermelho", 27, ["Wi-Fi nativo", "MyLink", "Controle de tração"]),
  c("onix-plus-premier-2023", "Chevrolet", "Onix Plus", "1.0 Turbo Premier", 2023, 14000, 104900, "Automático", "Sedan", "Cinza", 260, ["Turbo", "Partida por botão", "Alerta de ponto cego"]),
  c("argo-drive-2022", "Fiat", "Argo", "1.0 Drive", 2022, 29000, 68900, "Manual", "Hatch", "Branco", 90, ["Multimídia 7\"", "Volante multifuncional", "Sensor de ré"]),
  c("cronos-precision-2023", "Fiat", "Cronos", "1.3 Precision", 2023, 21000, 89900, "Automático", "Sedan", "Preto", 260, ["Câmbio CVT", "Porta-malas 525L", "Ar digital"]),
  c("polo-highline-2022", "Volkswagen", "Polo", "1.0 TSI Highline", 2022, 33000, 96900, "Automático", "Hatch", "Azul", 240, ["Turbo", "Active Info Display", "Faróis full LED"]),
  c("virtus-comfortline-2021", "Volkswagen", "Virtus", "1.0 TSI Comfortline", 2021, 46000, 89900, "Automático", "Sedan", "Prata", 250, ["Turbo", "Piloto automático", "App-Connect"]),
  c("mobi-like-2023", "Fiat", "Mobi", "1.0 Like", 2023, 12000, 56900, "Manual", "Hatch", "Vermelho", 27, ["Econômico", "Ar-condicionado", "Direção hidráulica"]),
  c("kwid-zen-2023", "Renault", "Kwid", "1.0 Zen", 2023, 16000, 58900, "Manual", "Hatch", "Laranja", 55, ["Econômico", "4 airbags", "Multimídia"]),
  c("creta-limited-2022", "Hyundai", "Creta", "1.0 TGDI Limited", 2022, 30000, 124900, "Automático", "SUV", "Cinza", 260, ["Turbo", "Teto solar", "Bluelink"]),
  c("tcross-comfortline-2022", "Volkswagen", "T-Cross", "200 TSI Comfortline", 2022, 34000, 119900, "Automático", "SUV", "Branco", 90, ["Turbo", "Painel digital", "Frenagem autônoma"]),
  c("tracker-lt-2022", "Chevrolet", "Tracker", "1.0 Turbo LT", 2022, 38000, 109900, "Automático", "SUV", "Azul", 245, ["Turbo", "Wi-Fi", "6 airbags"]),
  c("kicks-advance-2022", "Nissan", "Kicks", "1.6 Advance", 2022, 36000, 106900, "Automático", "SUV", "Vermelho", 27, ["CVT", "Câmera 360°", "Partida remota"]),
  c("renegade-longitude-2021", "Jeep", "Renegade", "1.3 T270 Longitude", 2021, 49000, 112900, "Automático", "SUV", "Verde", 150, ["Turbo", "Uconnect 8.4\"", "Bancos em couro"]),
  c("strada-volcano-2023", "Fiat", "Strada", "1.3 Volcano CD", 2023, 22000, 109900, "Automático", "Picape", "Cinza", 260, ["Cabine dupla", "CVT", "Caçamba 844L"]),
  c("saveiro-robust-2022", "Volkswagen", "Saveiro", "1.6 Robust CD", 2022, 41000, 84900, "Manual", "Picape", "Branco", 90, ["Cabine dupla", "Protetor de caçamba"]),
];
export const getCar = (id: string) => CARS.find((x) => x.id === id);
export const kmFmt = (n: number) => n.toLocaleString("pt-BR") + " km";
