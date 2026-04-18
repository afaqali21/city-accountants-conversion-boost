import { SITE } from "@/lib/site";

export const SchemaJsonLd = () => {
  const data = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: SITE.name,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "43B Formans Rd",
      addressLocality: "Birmingham",
      postalCode: "B11 3AA",
      addressCountry: "GB",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "17:00",
      },
    ],
    areaServed: "Birmingham, United Kingdom",
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};
