/**
 * The addresses of the detail pages, kept apart from the content so the proxy can
 * read them without loading it. Adding a job or project starts here.
 */
export const jobSlugs = ["babitalk", "megazone-cloud"] as const;
export const projectSlugs = ["megabobs", "oddkit"] as const;

export type JobSlug = (typeof jobSlugs)[number];
export type ProjectSlug = (typeof projectSlugs)[number];
