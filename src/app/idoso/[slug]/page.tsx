import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getElderlyBySlug, getAllSlugs } from "@/lib/prismic/queries";
import { ElderlyCard } from "@/components/cards/ElderlyCard";

// Rota: /idoso/[slug]

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllSlugs("idoso");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/idoso/[slug]">
): Promise<Metadata> {
  return {
    title: "ID Card | Idoso",
    robots: { index: false, follow: false },
  };
}

export default async function IdosoPage(props: PageProps<"/idoso/[slug]">) {
  const { slug } = await props.params;
  const document = await getElderlyBySlug(slug);

  if (!document) notFound();

  return (
    <main
      className="min-h-dvh flex items-center justify-center p-6"
      style={{
        background:
          "radial-gradient(ellipse at 30% 0%, rgba(16,185,129,0.12) 0%, transparent 60%), #0f0f13",
      }}
    >
      <ElderlyCard document={document} />
    </main>
  );
}
