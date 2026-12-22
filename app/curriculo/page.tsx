import type { Metadata } from "next";
import Curriculo from "./curriculo";
import "./curriculo.css";

const title = "Lucas Oliveira | Gerente de Operações e Marketing";
const description = "15 anos no varejo, do balcão à gerência. Conheça as campanhas, o plano de 90 dias e os sistemas que desenvolvi para vendas e atendimento.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/curriculo/" },
  robots: { index: false, follow: true },
  openGraph: { title, description, type: "website", locale: "pt_BR", url: "/curriculo/", images: ["/lucas-linkedin.jpg"] },
  twitter: { card: "summary", title, description, images: ["/lucas-linkedin.jpg"] },
};

export default function Page() {
  return <Curriculo />;
}
