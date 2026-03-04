export default function LocalSEO() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "SB Hospedaje",
    description:
      "Arriendo de piezas y cabañas en Santa Bárbara para trabajadores y turistas.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santa Bárbara",
      addressRegion: "Biobío",
      addressCountry: "CL",
    },
    telephone: "+56936361818",
    url: "https://sbhospedaje.cl",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}