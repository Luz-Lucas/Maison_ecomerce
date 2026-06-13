"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FiltersSidebar } from "@/components/listing/filters-sidebar";

export function MobileFilters() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="lg:hidden">
          <SlidersHorizontal className="h-4 w-4" />
          Filtrar
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[88vw] max-w-sm overflow-auto">
        <SheetHeader className="mb-4">
          <SheetTitle>Filtros</SheetTitle>
        </SheetHeader>
        <FiltersSidebar onApply={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
