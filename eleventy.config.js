import { parseDocument } from "htmlparser2";

// Remove every element whose data-lang doesn't match the page language, by cutting
// its exact source range out of the HTML. Everything else stays byte-for-byte as written.
// Text inside <script> is not parsed as markup, so runtime templates in JS keep all
// three languages and the CSS language rules still handle those.
function stripOtherLanguages(html, lang) {
  const doc = parseDocument(html, { withStartIndices: true, withEndIndices: true });
  const ranges = [];
  const walk = (node) => {
    for (const child of node.children || []) {
      if (child.type === "tag" && child.attribs && "data-lang" in child.attribs) {
        if (child.attribs["data-lang"] !== lang) {
          ranges.push([child.startIndex, child.endIndex + 1]);
          continue;
        }
      }
      walk(child);
    }
  };
  walk(doc);
  let out = html;
  for (let i = ranges.length - 1; i >= 0; i--) {
    let [start, end] = ranges[i];
    // If the element sat alone on its line, drop the whole line so no blank gaps are left.
    const lineStart = out.lastIndexOf("\n", start - 1) + 1;
    const nl = out.indexOf("\n", end);
    const lineEnd = nl === -1 ? out.length : nl;
    if (/^[ \t]*$/.test(out.slice(lineStart, start)) && /^[ \t]*$/.test(out.slice(end, lineEnd))) {
      start = lineStart;
      end = nl === -1 ? out.length : nl + 1;
    }
    out = out.slice(0, start) + out.slice(end);
  }
  return out;
}

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets", "src/CNAME": "CNAME", "src/logo-ref-368x112.png": "logo-ref-368x112.png" });

  // URL of a page in a given language: TR at the root, others under /en/ and /ru/.
  eleventyConfig.addFilter("langUrl", (lang, slug) => {
    const dir = lang === "tr" ? "/" : `/${lang}/`;
    return slug === "index" ? dir : `${dir}${slug}.html`;
  });

  eleventyConfig.addTransform("langStrip", function (content) {
    if (!this.page.outputPath?.endsWith(".html")) return content;
    const m = content.match(/<html lang="(tr|en|ru)"/);
    return m ? stripOtherLanguages(content, m[1]) : content;
  });

  return {
    dir: { input: "src", output: "_site" },
    // Page bodies are plain HTML: don't run them through a template engine.
    htmlTemplateEngine: false,
    templateFormats: ["html", "njk"],
  };
}
