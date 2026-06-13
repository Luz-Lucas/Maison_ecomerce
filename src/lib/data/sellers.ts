import type { Seller } from "@/lib/types";

export const sellers: Seller[] = [
  {
    id: "seller-1",
    name: "Boutique Heritage",
    location: "São Paulo, SP",
    rating: 4.9,
    salesCount: 1840,
    responseTime: "responde em até 2h",
    memberSince: "2019-03-12",
    verified: true,
    description:
      "Especializada em alta relojoaria e peças de coleção, com certificação de autenticidade emitida por peritos credenciados.",
  },
  {
    id: "seller-2",
    name: "Maison Curada",
    location: "Rio de Janeiro, RJ",
    rating: 4.8,
    salesCount: 1265,
    responseTime: "responde em até 4h",
    memberSince: "2020-07-02",
    verified: true,
    description:
      "Curadoria de bolsas e acessórios europeus com procedência documentada e revisão completa em ateliê próprio.",
  },
  {
    id: "seller-3",
    name: "Atelier 47",
    location: "Curitiba, PR",
    rating: 5.0,
    salesCount: 689,
    responseTime: "responde em até 1h",
    memberSince: "2021-01-18",
    verified: true,
    description:
      "Joalheria boutique com gemologista residente. Todas as pedras acompanham certificado internacional.",
  },
  {
    id: "seller-4",
    name: "Galeria Norte",
    location: "Belo Horizonte, MG",
    rating: 4.7,
    salesCount: 932,
    responseTime: "responde em até 6h",
    memberSince: "2018-11-30",
    verified: true,
    description:
      "Design autoral e decoração assinada, com peças numeradas de estúdios europeus e brasileiros.",
  },
  {
    id: "seller-5",
    name: "Essência Rare",
    location: "São Paulo, SP",
    rating: 4.9,
    salesCount: 2104,
    responseTime: "responde em até 3h",
    memberSince: "2019-09-25",
    verified: true,
    description:
      "Perfumaria de nicho importada com lacre original e armazenamento climatizado.",
  },
  {
    id: "seller-6",
    name: "Studio Velasco",
    location: "Porto Alegre, RS",
    rating: 4.8,
    salesCount: 540,
    responseTime: "responde em até 5h",
    memberSince: "2022-04-08",
    verified: true,
    description:
      "Moda designer e calçados europeus selecionados a cada temporada, sempre em estado impecável.",
  },
];

export function getSeller(id: string): Seller | undefined {
  return sellers.find((s) => s.id === id);
}
