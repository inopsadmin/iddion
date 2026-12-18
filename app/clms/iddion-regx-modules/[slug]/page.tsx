import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ModuleTemplate from "@/components/modules/ModuleTemplate";
import { modules } from "@/lib/module";
import ModuleSwitcher from "@/components/modules/ModuleSwitcher";
import { routeMetadata } from "@/lib/seoMetadata";
import FAQPageJsonLd from "@/components/FAQPageJsonLd";

export async function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mod = modules.find((m) => m.slug === slug);
  if (!mod) return {};
  return routeMetadata({
    title: mod.seoTitle ?? `${mod.badge} | CLMS Module — InOps Solutions`,
    description: mod.seoDescription ?? mod.description,
    path: `/contract-labour-management/iddion-regx-modules/${slug}`,
    extraKeywords: mod.seoKeywords ?? ["CLMS module", "contract labour software India", mod.badge],
  });
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const selectedModule = modules.find(
    (item) => item.slug === slug
  );

  if (!selectedModule) {
    notFound();
  }

  return(
    <main style={{ paddingTop: "calc(var(--home-nav-offset) + var(--module-nav-height, 0px))", transition: "padding-top 0.3s ease-in-out" }}>
      {selectedModule.faq && selectedModule.faq.length > 0 && (
        <FAQPageJsonLd items={selectedModule.faq} />
      )}
      <ModuleSwitcher activeSlug={slug}/>
      <ModuleTemplate data={selectedModule} />
    </main>
  )
}