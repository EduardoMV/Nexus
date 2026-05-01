import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus Consultoría | Contabilidad, Legal y Tecnología",
  description:
    "Firma de asesoría multidisciplinaria que integra expertos en contabilidad, derecho corporativo y tecnología para el crecimiento integral de tu empresa.",
  keywords:
    "consultoría fiscal, asesoría legal, tecnología empresarial, contabilidad, auditoría, derecho corporativo, desarrollo de software, México",
  openGraph: {
    title: "Nexus Consultoría",
    description:
      "Contabilidad, Legal y Tecnología: tres expertos, una sola consultoría.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
