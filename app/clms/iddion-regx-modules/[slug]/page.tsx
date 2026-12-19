import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ModuleTemplate from "@/components/modules/ModuleTemplate";
import { modules } from "@/lib/module";
import ModuleSwitcher from "@/components/modules/ModuleSwitcher";
import { routeMetadata } from "@/lib/seoMetadata";
import FAQPageJsonLd from "@/components/FAQPageJsonLd";
import { SITE_URL } from "@/lib/site";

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
    path: `/clms/iddion-regx-modules/${slug}`,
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": SITE_URL,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Contract Labour Management",
        "item": `${SITE_URL}/clms`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": selectedModule.badge,
        "item": `${SITE_URL}/clms/iddion-regx-modules/${slug}`,
      },
    ],
  };

  return(
    <main style={{ paddingTop: "calc(var(--home-nav-offset) + var(--module-nav-height, 0px))", transition: "padding-top 0.3s ease-in-out" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {selectedModule.faq && selectedModule.faq.length > 0 && (
        <FAQPageJsonLd items={selectedModule.faq} />
      )}
      <ModuleSwitcher activeSlug={slug}/>
      <ModuleTemplate data={selectedModule} />
    </main>
  )
}
