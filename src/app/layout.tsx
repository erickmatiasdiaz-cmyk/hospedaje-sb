import type { Metadata } from "next";
import "./global.css";
import "leaflet/dist/leaflet.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sbhospedaje.cl"),
  title: "SB Hospedaje | Arriendo de piezas y cabañas en Santa Bárbara",
  description:
    "Hospedaje en Santa Bárbara. Arriendo de piezas y cabañas cómodas para trabajadores y turistas. Reserva tu estadía por WhatsApp.",

  keywords: [
    "hospedaje santa barbara",
    "cabañas santa barbara",
    "arriendo piezas santa barbara",
    "hospedaje region del biobio",
  ],

  openGraph: {
    title: "SB Hospedaje",
    description:
      "Arriendo de piezas y cabañas en Santa Bárbara. Ideal para trabajadores y turistas.",
    url: "https://sbhospedaje.cl",
    siteName: "SB Hospedaje",
    images: [
      {
        url: "/hero1.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
