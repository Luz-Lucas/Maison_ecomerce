import { Lock, ShieldCheck, BadgeCheck } from "lucide-react";

export function SecurityBadges() {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border pt-6 text-[11px] text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <Lock className="h-3.5 w-3.5" /> Criptografia TLS
      </span>
      <span className="flex items-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5" /> Compra protegida
      </span>
      <span className="flex items-center gap-1.5">
        <BadgeCheck className="h-3.5 w-3.5" /> Peças autenticadas
      </span>
    </div>
  );
}
