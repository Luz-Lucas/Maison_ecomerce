import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MAISON — Marketplace de Luxo",
    template: "%s | MAISON",
  },
  description:
    "Curadoria de relógios suíços, joias, bolsas italianas, perfumes exclusivos e peças de design. Autenticidade garantida em cada compra.",
  keywords: [
    "luxo",
    "marketplace",
    "relógios",
    "joias",
    "bolsas",
    "perfumes",
    "moda designer",
  ],
  openGraph: {
    title: "MAISON — Marketplace de Luxo",
    description:
      "Curadoria de peças de luxo autenticadas: relógios, joias, bolsas e mais.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
