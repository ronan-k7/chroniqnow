/** Canonical organizational byline for the publication's articles. */
export const EDITORIAL_DESK_NAME = "Chroniq Now Editorial Desk";
export const EDITORIAL_DESK_SLUG = "chroniq-now-desk";
export const EDITORIAL_DESK_PATH = `/our-team/${EDITORIAL_DESK_SLUG}/`;
export const EDITORIAL_DESK_URL = `https://www.chroniqnow.com${EDITORIAL_DESK_PATH}`;

export interface AuthorProfile {
  name: string;
  slug: string;
  url: string;
  type: "Person" | "Organization";
  summary: string;
  image?: string;
  biography: string | null;
  qualifications: string[];
  professionalProfiles: { label: string; url: string }[];
  previousWork: { label: string; url: string }[];
}

export const editorialDesk: AuthorProfile = {
  name: EDITORIAL_DESK_NAME,
  slug: EDITORIAL_DESK_SLUG,
  url: EDITORIAL_DESK_URL,
  type: "Organization",
  summary: "Chroniq Now Editorial Desk is the organizational byline for content published under Chroniq Now's editorial responsibility. It identifies the publication rather than an individual writer. Readers can contact the publication with questions about authorship, sources and corrections.",
  biography: null,
  qualifications: [],
  professionalProfiles: [],
  previousWork: [],
};

export const authors: AuthorProfile[] = [editorialDesk];

function normalizeName(name: string): string {
  return name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/gi, " ").trim().toLowerCase();
}

/** Exact normalized byline matching; never infer the identity of a writer. */
export function getAuthorProfile(name?: string | null): AuthorProfile | undefined {
  if (!name) return undefined;
  return authors.find((author) => normalizeName(author.name) === normalizeName(name));
}

export function getAuthorBySlug(slug: string): AuthorProfile | undefined {
  return authors.find((author) => author.slug === slug);
}

/** Use the same author entity ID in every article and the author profile. */
export function editorialDeskStructuredData() {
  return {
    "@type": "Organization",
    "@id": `${EDITORIAL_DESK_URL}#author`,
    name: EDITORIAL_DESK_NAME,
    url: EDITORIAL_DESK_URL,
  };
}
