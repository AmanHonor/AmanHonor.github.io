// Prefix public file paths when the site is served from a sub-path (GitHub Pages project sites).
export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
