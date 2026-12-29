import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/site/CaseStudy";
import { SiteHeader } from "@/components/site/SiteHeader";
import { bySlug, projects } from "@/data/projects";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: `${p.title} · Rishi Sangare`, description: p.line } : {};
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <SiteHeader current="/work/" />
      <main className="pg">
        <CaseStudy p={p} />
        <a className="pg-next" href={`/work/${next.slug}/`}><span>Next project</span>{next.title}</a>
      </main>
    </>
  );
}
