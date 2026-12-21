// Every page in this folder is built once per language (TR at /, EN at /en/, RU at /ru/).
// The markup keeps all three languages side by side; the build strips the ones that
// don't belong to each output (see the "langStrip" transform in eleventy.config.js).
export default {
  layout: "layouts/base.njk",
  pagination: { data: "site.langs", size: 1, alias: "lang", addAllPagesToCollections: true },
  eleventyComputed: {
    slug: (data) => data.page.filePathStem.split("/").pop(),
    isHome: (data) => data.page.filePathStem.endsWith("/index"),
  },
  permalink: (data) => {
    const slug = data.page.filePathStem.split("/").pop();
    const dir = data.lang === "tr" ? "" : `${data.lang}/`;
    return `${dir}${slug}.html`;
  },
};
