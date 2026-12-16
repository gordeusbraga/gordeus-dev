import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matheus Braga | Desenvolvedor Full Stack",
  description:
    "Matheus Braga, desenvolvedor full stack sênior em Belo Horizonte. Sistemas web de ponta a ponta, com foco em banco de dados, integrações e segurança.",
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
