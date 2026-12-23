import Head from "next/head";
import SiteHeader from "../layout/SiteHeader";
import SiteFooter from "../layout/SiteFooter";
import ScrollUpButton from "../layout/ScrollUpButton";
import Breadcrumbs from "../sections/Breadcrumbs";
import CtaSubscribe from "../sections/CtaSubscribe";
import FreebiesShowcase from "../sections/FreebiesShowcase";
import FreebieArticle from "../sections/FreebieArticle";
import HeroCoverImage from "../sections/HeroCoverImage";
import BlogRelatedPosts from "../blog/BlogRelatedPosts";
import { CANONICAL_SITE_URL, absoluteUrl } from "../../lib/blog/site-config";
import { ogImageFor } from "../../lib/seo/og-image";
import { FREEBIE_CODE_CATEGORIES } from "../../data/freebies-listing";
import type { FreebieItem } from "../../types/data";
import type { BlogPostMeta } from "../../types/blog";
import type { NavData } from "../../lib/nav/types";

type Props = {
  item: FreebieItem;
  navData?: NavData;
  relatedPosts?: BlogPostMeta[];
};

// «freebie» уходит из суффикса тайтла: раздел теперь называется Resources.
// «Figma» остаётся у Figma-файлов, иначе пропадает соответствие запросам
// вида «free figma ios ui kit», по которым эти страницы и ранжируются.
// Категорий кода теперь пять, поэтому проверяем вхождение в список,
// а не сравниваем с двумя строками.
function suffixForCategory(category: string) {
  return FREEBIE_CODE_CATEGORIES.includes(category) ? "free open source code" : "free Figma file";
}

// Точечные исключения для ресурсов, к которым общий суффикс неправдив.
// Inspicado — бесплатная веб-библиотека, а не открытый код (согласовано
// с автором 15.12.2026).
// Isometric technical drawing — в репозитории нет файла LICENSE, поэтому
// «open source» был бы неправдой (согласовано с автором 17.12.2026).
const SUFFIX_OVERRIDES: Record<string, string> = {
  inspicado: "free UI reference library",
  "isometric-technical-drawing": "free agent skill",
};

export default function FreebieDetailPage({ item, navData, relatedPosts = [] }: Props) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Resources", href: "/freebies" },
    { label: item.title },
  ];

  const title = `${item.title} (${SUFFIX_OVERRIDES[item.slug] ?? suffixForCategory(item.category)})`;
  const description = item.description;
  const canonical = `${CANONICAL_SITE_URL}/freebies/${item.slug}`;
  // Page artwork stays in its own ratio; the social tags use the prepared
  // 1200x630 card so timelines do not crop a 4:3 screenshot at random.
  const ogImage = absoluteUrl(ogImageFor(item.image));

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={description} name="description" />
        <link href={canonical} rel="canonical" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
      </Head>
      <SiteHeader navData={navData} />
      <main className="pt-[70em]">
        <div className="section is-height-100vh">
          <div className="section-padding top-80 bottom-64">
            <div className="container">
              <div className="template_hero-sect is-light">
                <div className="template_hero-wr">
                  <h1 className="heading-style-h1">{item.title}</h1>
                  <p className="heading-style-h5">{item.description}</p>
                  <div className="template_hero-btn-wr">
                    <a
                      className="button w-inline-block"
                      href={item.duplicateHref}
                      target="_blank"
                      rel={
                        item.slug === "inspicado" || item.slug === "pascal-editor"
                          ? "nofollow noopener noreferrer"
                          : "noopener noreferrer"
                      }
                    >
                      <div className="text-size-large text-weight-bold">
                        {item.ctaLabel ?? (item.isFree ? "Duplicate ⚡" : "Buy")}
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <HeroCoverImage key={item.slug} src={item.image} alt={item.imageAlt ?? title} />
        </div>
        <div className="hide-on-mobile">
          <Breadcrumbs items={breadcrumbs} />
          <div className="spacer-24" />
        </div>
        <FreebieArticle slug={item.slug} />
        <BlogRelatedPosts posts={relatedPosts} title="Related articles" eagerFirst={false} />
        <FreebiesShowcase excludeSlug={item.slug} />
        <CtaSubscribe />
      </main>
      <SiteFooter navData={navData} hideSubscribe />
      <ScrollUpButton />
    </>
  );
}
