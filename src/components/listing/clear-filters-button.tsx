"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function ClearFiltersButton() {
  const router = useRouter();
  return (
    <Button variant="outline" onClick={() => router.push("/produtos")}>
      Limpar filtros
    </Button>
  );
}
