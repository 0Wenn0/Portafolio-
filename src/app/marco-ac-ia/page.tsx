import type { Metadata } from "next";
import { AcIaFramework } from "@/components/AcIaFramework";
import { acIa } from "@/content/acIa";

// Borrador: página oculta (sin enlace en el menú ni en el sitemap) y fuera de buscadores.
export const metadata: Metadata = {
  title: acIa.metaTitle,
  description: acIa.metaDescription,
  alternates: { canonical: "/marco-ac-ia" },
  robots: { index: false, follow: false },
};

export default function AcIaPage() {
  return <AcIaFramework />;
}
