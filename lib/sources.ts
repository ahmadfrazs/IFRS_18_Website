// The IFRS Foundation pages every fact on this site comes from.
// Each page of the site links to the source next to the fact it supports.

export type Source = {
  title: string;
  url: string;
};

export const SOURCES = {
  // IFRS 18 page in the list of issued standards
  standardPage: {
    title: "IFRS Foundation: IFRS 18 Presentation and Disclosure in Financial Statements (standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  // IFRS 18 supporting material page (gives the exact issue date)
  supportingMaterial: {
    title: "IFRS Foundation: IFRS 18 supporting material",
    url: "https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html",
  },
  // Project Summary PDF published with the standard, April 2024
  projectSummary: {
    title: "IFRS Foundation: IFRS 18 Project Summary, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  // One-page overview PDF, April 2024
  onePage: {
    title: "IFRS Foundation: IFRS 18 on one page, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf",
  },
} satisfies Record<string, Source>;
