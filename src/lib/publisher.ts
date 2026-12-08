/** Existing publication name and contact addresses, shared by publisher pages. */
export const publisher = {
  name: "Chroniq Now",
  siteUrl: "https://www.chroniqnow.com",
  contactEmail: "contact@chroniqnow.com",
  correctionsEmail: "corrections@chroniqnow.com",
  tipsEmail: "tips@chroniqnow.com",
};

/** Unknown ownership, company registration and staff credentials are omitted. */
export function publisherStructuredData() {
  return {
    "@type": "NewsMediaOrganization",
    "@id": `${publisher.siteUrl}/#organization`,
    name: publisher.name,
    url: `${publisher.siteUrl}/`,
    email: publisher.contactEmail,
    logo: { "@type": "ImageObject", url: `${publisher.siteUrl}/images/chroniq-now-logo.webp` },
    ethicsPolicy: `${publisher.siteUrl}/editorial-policy/`,
    correctionsPolicy: `${publisher.siteUrl}/correction-policy/`,
    ownershipFundingInfo: `${publisher.siteUrl}/ownership-and-funding/`,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "editorial inquiries", email: publisher.contactEmail },
      { "@type": "ContactPoint", contactType: "corrections", email: publisher.correctionsEmail },
      { "@type": "ContactPoint", contactType: "news tips", email: publisher.tipsEmail },
    ],
  };
}
