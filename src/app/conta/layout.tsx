import type { Metadata } from "next";
import { AccountNav } from "@/components/account/account-nav";
import { mockUser } from "@/lib/data";

export const metadata: Metadata = {
  title: "Minha conta",
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const firstName = mockUser.name.split(" ")[0];

  return (
    <div className="container py-10 md:py-14">
      <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
        Olá, {firstName}
      </p>
      <h1 className="mt-2 font-serif text-4xl">Minha conta</h1>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
        <aside>
          <AccountNav />
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
