import type { Category } from "@/lib/types";
import { img, IMAGE_POOL } from "./images";

export const categories: Category[] = [
  {
    slug: "relogios",
    name: "Relógios",
    description: "Alta relojoaria suíça e peças de coleção",
    image: img(IMAGE_POOL.relogios[0]),
    featured: true,
  },
  {
    slug: "joias",
    name: "Joias",
    description: "Ouro 18k, diamantes e pedras certificadas",
    image: img(IMAGE_POOL.joias[0]),
    featured: true,
  },
  {
    slug: "bolsas",
    name: "Bolsas",
    description: "Couro italiano e ateliês de tradição",
    image: img(IMAGE_POOL.bolsas[0]),
    featured: true,
  },
  {
    slug: "perfumes",
    name: "Perfumes",
    description: "Fragrâncias raras e edições de nicho",
    image: img(IMAGE_POOL.perfumes[0]),
    featured: true,
  },
  {
    slug: "oculos",
    name: "Óculos",
    description: "Acetatos artesanais e lentes premium",
    image: img(IMAGE_POOL.oculos[0]),
    featured: false,
  },
  {
    slug: "sapatos",
    name: "Sapatos",
    description: "Calçados designer feitos à mão",
    image: img(IMAGE_POOL.sapatos[0]),
    featured: false,
  },
  {
    slug: "decoracao",
    name: "Decoração",
    description: "Peças assinadas para interiores",
    image: img(IMAGE_POOL.decoracao[0]),
    featured: false,
  },
  {
    slug: "viagem",
    name: "Viagem",
    description: "Malas e acessórios para grandes jornadas",
    image: img(IMAGE_POOL.viagem[0]),
    featured: false,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
