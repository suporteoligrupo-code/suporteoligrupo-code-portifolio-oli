import type { Metadata } from "next";
import Curriculo from "./curriculo";
import "./curriculo.css";

const title = "Lucas Oliveira | Gerente de Operações e Marketing";
const description = "Minha trajetória no varejo, da liderança de equipes à criação de marcas e sistemas. Conheça os projetos e experimente o delivery 3D do Zoinho.";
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
