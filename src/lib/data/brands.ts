import type { Brand } from "@/lib/types";

export const brands: Brand[] = [
  {
    slug: "lumiere-geneve",
    name: "Lumière Genève",
    country: "Suíça",
    description: "Manufatura relojoeira independente fundada em 1924.",
    exclusive: true,
  },
  {
    slug: "casa-fiorelli",
    name: "Casa Fiorelli",
    country: "Itália",
    description: "Bolsas em couro toscano, costuradas à mão em Florença.",
    exclusive: true,
  },
  {
    slug: "atelier-dor",
    name: "Atelier d'Or",
    country: "França",
    description: "Alta joalheria parisiense com diamantes certificados.",
    exclusive: true,
  },
  {
    slug: "maison-noir",
    name: "Maison Noir",
    country: "França",
    description: "Perfumaria de nicho com extratos raros e edições numeradas.",
    exclusive: false,
  },
  {
    slug: "vetra-milano",
    name: "Vetra Milano",
    country: "Itália",
    description: "Óculos em acetato italiano polidos artesanalmente.",
    exclusive: false,
  },
  {
    slug: "henrik-strom",
    name: "Henrik Strøm",
    country: "Dinamarca",
    description: "Design escandinavo em mobiliário e objetos de desejo.",
    exclusive: true,
  },
  {
    slug: "alba-calzature",
    name: "Alba Calzature",
    country: "Itália",
    description: "Sapatos femininos e masculinos feitos sob medida.",
    exclusive: false,
  },
  {
    slug: "voyager-1893",
    name: "Voyager 1893",
    country: "Inglaterra",
    description: "Malas e baús de viagem desde a era dos transatlânticos.",
    exclusive: true,
  },
  {
    slug: "aurea-rio",
    name: "Áurea Rio",
    country: "Brasil",
    description: "Joias contemporâneas em ouro 18k e pedras brasileiras.",
    exclusive: false,
  },
  {
    slug: "kobenhavn-time",
    name: "København Time",
    country: "Dinamarca",
    description: "Relógios minimalistas com calibres suíços.",
    exclusive: false,
  },
  {
    slug: "scent-and-stone",
    name: "Scent & Stone",
    country: "Inglaterra",
    description: "Fragrâncias unissex inspiradas em paisagens britânicas.",
    exclusive: false,
  },
  {
    slug: "linea-pura",
    name: "Linea Pura",
    country: "Itália",
    description: "Decoração assinada e cristais soprados em Murano.",
    exclusive: true,
  },
];

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
