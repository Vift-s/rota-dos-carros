export const SITE = {
  nome: "AutoPrime Veículos",
  whatsapp: "5511900000000",
  telefone: "(11) 0000-0000",
  email: "contato@autoprime.com.br",
  endereco: "Av. Exemplo, 1000 – São Paulo/SP",
  horario: "Seg a Sex 9h–19h · Sáb 9h–15h",
  instagram: "https://instagram.com/autoprimeveiculos",
  facebook: "https://facebook.com/autoprimeveiculos",
  youtube: "https://youtube.com/@autoprimeveiculos",
  tiktok: "https://tiktok.com/@autoprimeveiculos",
};
export const waLink = (msg: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
