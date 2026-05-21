import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPetBySlug, getAllSlugs } from "@/lib/prismic/queries";
import { PetCard } from "@/components/cards/PetCard";

// Rota: /pet/[slug]

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllSlugs("pet");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/pet/[slug]">
): Promise<Metadata> {
  return {
    title: "ID Card | Pet",
    robots: { index: false, follow: false },
  };
}

export default async function PetPage(props: PageProps<"/pet/[slug]">) {
  const { slug } = await props.params;
  const document = await getPetBySlug(slug);

  if (!document) notFound();

  return (
    <main
      className="min-h-dvh flex items-center justify-center p-6"
      style={{
        background:
          "radial-gradient(ellipse at 70% 20%, rgba(168,85,247,0.12) 0%, transparent 60%), #0f0f13",
      }}
    >
      <PetCard document={document} />
    </main>
  );
}
