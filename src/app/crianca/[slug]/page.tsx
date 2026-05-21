import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getChildBySlug, getAllSlugs } from "@/lib/prismic/queries";
import { ChildCard } from "@/components/cards/ChildCard";

// Rota: /crianca/[slug]

export const revalidate = 3600; // ISR: revalida a cada 1h
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllSlugs("crianca");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/crianca/[slug]">
): Promise<Metadata> {
  // LGPD: sem dados pessoais em meta tags
  return {
    title: "ID Card | Criança",
    robots: { index: false, follow: false },
  };
}

export default async function CriancaPage(props: PageProps<"/crianca/[slug]">) {
  const { slug } = await props.params;

  const document = await getChildBySlug(slug);


  return (
    <main
      className="min-h-dvh flex items-center justify-center p-6"
      style={{
        background:
          "radial-gradient(ellipse at 60% 0%, rgba(99,102,241,0.12) 0%, transparent 60%), #0f0f13",
      }}
    >
      <ChildCard document={document} />
    </main>
  );
}
