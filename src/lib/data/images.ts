// Pool curado de imagens (Unsplash) usado por todo o catálogo mockado.
// Sempre referencie imagens através de img() para manter parâmetros consistentes.

export function img(id: string, w = 1200): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export const IMAGE_POOL = {
  relogios: [
    "photo-1523170335258-f5ed11844a49",
    "photo-1547996160-81dfa63595aa",
    "photo-1522312346375-d1a52e2b99b3",
    "photo-1612817159949-195b6eb9e31a",
    "photo-1508057198894-247b23fe5ade",
  ],
  joias: [
    "photo-1515562141207-7a88fb7ce338",
    "photo-1605100804763-247f67b3557e",
    "photo-1599643478518-a784e5dc4c8f",
    "photo-1611591437281-460bfbe1220a",
    "photo-1535632066927-ab7c9ab60908",
  ],
  bolsas: [
    "photo-1584917865442-de89df76afd3",
    "photo-1548036328-c9fa89d128fa",
    "photo-1559563458-527698bf5295",
    "photo-1566150905458-1bf1fc113f0d",
  ],
  perfumes: [
    "photo-1541643600914-78b084683601",
    "photo-1592945403244-b3fbafd7f539",
    "photo-1523293182086-7651a899d37f",
    "photo-1588405748880-12d1d2a59f75",
  ],
  oculos: [
    "photo-1572635196237-14b3f281503f",
    "photo-1511499767150-a48a237f0083",
    "photo-1577803645773-f96470509666",
  ],
  sapatos: [
    "photo-1543163521-1bf539c55dd2",
    "photo-1549298916-b41d501d3772",
    "photo-1595950653106-6c9ebd614d3a",
  ],
  decoracao: [
    "photo-1513519245088-0e12902e5a38",
    "photo-1567016432779-094069958ea5",
    "photo-1586023492125-27b2c045efd7",
    "photo-1505693416388-ac5ce068fe85",
  ],
  viagem: [
    "photo-1565026057447-bc90a3dceb87",
    "photo-1553062407-98eeb64c6a62",
    "photo-1581553680321-4fffae59fccd",
    "photo-1547949003-9792a18a2601",
  ],
  editorial: [
    "photo-1490481651871-ab68de25d43d",
    "photo-1483985988355-763728e1935b",
    "photo-1469334031218-e382a71b716b",
    "photo-1445205170230-053b83016050",
    "photo-1487222477894-8943e31ef7b2",
  ],
} as const;

export type ImagePoolCategory = keyof typeof IMAGE_POOL;
