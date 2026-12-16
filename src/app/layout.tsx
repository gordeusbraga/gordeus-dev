import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://gordeusdev.vercel.app";
const title = "Matheus Braga | Desenvolvedor Full Stack Sênior";
const description =
  "Matheus Braga, desenvolvedor full stack sênior em Belo Horizonte. Sistemas web de ponta a ponta com TypeScript, Node.js, Next.js e PostgreSQL, com foco em banco de dados, integrações e segurança.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Matheus Braga Carraro Pedrosa", url: siteUrl }],
  keywords: [
    "Matheus Braga",
    "desenvolvedor full stack",
    "desenvolvedor full stack sênior",
    "Belo Horizonte",
    "TypeScript",
    "Node.js",
    "Next.js",
    "PostgreSQL",
    "AppSec",
  ],
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Matheus Braga",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Matheus Braga, Desenvolvedor Full Stack Sênior" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
