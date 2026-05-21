import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPersonBySlug, getAllSlugs } from "@/lib/prismic/queries";
import { PersonCard } from "@/components/cards/PersonCard";

// Rota: /pessoa/[slug]
// Este é o card público do Desenvolvedor — indexável

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllSlugs("pessoa");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/pessoa/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  try {
    const { getPersonBySlug } = await import("@/lib/prismic/queries");
    const doc = await getPersonBySlug(slug);
    const name = doc.data.nome_completo ?? "Desenvolvedor";
    const titulo = doc.data.titulo ?? "ID Card Digital";
    return {
      title: `${name} — ${titulo} | ID Card`,
      description: `Cartão de identificação digital de ${name}. ${titulo}.`,
      // Card Pessoa é o único indexável (card público do dev)
      robots: { index: true, follow: true },
    };
  } catch {
    return { title: "ID Card | Pessoa" };
  }
}

export default async function PessoaPage(props: PageProps<"/pessoa/[slug]">) {
  const { slug } = await props.params;
  const document = await getPersonBySlug(slug);

  if (!document) notFound();

  return (
    <main
      className="min-h-dvh flex items-center justify-center p-6"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(244,63,94,0.14) 0%, transparent 60%), #0f0f13",
      }}
    >
      <PersonCard document={document} />
    </main>
  );
}
