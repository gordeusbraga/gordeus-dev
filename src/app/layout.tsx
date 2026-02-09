import type { Metadata } from "next";
import { Montserrat, Fira_Mono } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const firaMono = Fira_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-fira",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Matheus | Gordeus DEV",
  description: "Portfólio Full Stack Developer",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${firaMono.variable} font-sans antialiased bg-dark`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
