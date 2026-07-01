import { Helmet } from "react-helmet-async";
import { initialSnapshot } from "../../data/site";
import { siteRoutes } from "../../data/routes";

export function Seo({
  title,
  description,
  image,
  canonical,
  type = "website",
  noIndex = false,
  jsonLd
}: {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  type?: string;
  noIndex?: boolean;
  jsonLd?: object | object[];
}) {
  const settings = initialSnapshot.settings;
  const pageTitle = title ? `${title} | ${settings.siteName}` : settings.siteTitle;
  const pageDescription = description ?? settings.siteDescription;
  const pageImage = image ?? settings.ogImageUrl;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:type" content={type} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      {noIndex ? <meta name="robots" content="noindex,nofollow" /> : <meta name="robots" content="index,follow" />}
      <script type="application/ld+json">{JSON.stringify(jsonLd ?? defaultJsonLd)}</script>
    </Helmet>
  );
}

const defaultJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: initialSnapshot.settings.siteName,
    jobTitle: "Former Volvo Group Software Engineer",
    url: typeof window !== "undefined" ? window.location.origin : "https://example.com",
    sameAs: [initialSnapshot.settings.linkedinUrl, initialSnapshot.settings.githubUrl]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: initialSnapshot.settings.siteName,
    url: typeof window !== "undefined" ? window.location.origin : "https://example.com",
    potentialAction: {
      "@type": "SearchAction",
      target: `${typeof window !== "undefined" ? window.location.origin : "https://example.com"}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  }
];
