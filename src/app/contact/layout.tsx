import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous | Orthodontiste Aïn Zaghouan Nord, Tunis | Dr Mahmoud Qalalwa",
  description:
    "Prenez rendez-vous avec le Dr Mahmoud Qalalwa, orthodontiste à Aïn Zaghouan Nord (en face de l'Hôpital Mongi Slim, Tunis). Tél : 28 361 705, WhatsApp, horaires et plan d'accès.",
  openGraph: {
    title: "Contact & Rendez-vous | Dr Mahmoud Qalalwa, Orthodontiste à Tunis",
    description:
      "Cabinet d'orthodontie à Aïn Zaghouan Nord, en face de l'Hôpital Mongi Slim. Tél : 28 361 705.",
    url: "./",
    images: [
      {
        url: "/images/dr-mahmoud-qalalwa-portrait.jpg",
        width: 984,
        height: 997,
        alt: "Dr Mahmoud Qalalwa - Orthodontiste à Tunis",
      },
    ],
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
