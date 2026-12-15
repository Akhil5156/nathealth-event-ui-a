import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lineup } from "../../data";
import { SpeakerDetails } from "./SpeakerDetails";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => lineup.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = lineup.find((x) => x.slug === slug);
  if (!p) return {};
  // placeholder profiles stay out of search engines until a name is filled in
  return { title: `${p.name ?? p.label}, Annual Summit 2027`, description: p.about ?? "This profile will be published once confirmed.", robots: p.name ? undefined : { index: false } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!lineup.some((p) => p.slug === slug)) notFound();
  return <SpeakerDetails slug={slug} />;
}
