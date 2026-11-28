// Configurazione Eleventy del sito di Serena Cangiano.
// Le schede sono file Markdown con front matter YAML, una cartella per tipo di contenuto.

import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import * as yaml from "js-yaml";
import markdownIt from "markdown-it";

const md = markdownIt({ html: true, typographer: true });

const SHOW_DRAFTS = process.env.DRAFTS === "1";

// Segnaposto di lavoro: visibili in bozza, rimossi dal sito pubblicato.
const PLACEHOLDER = /\[(?:DA COMPLETARE|DA VERIFICARE|da scrivere|da completare)[^\]]*\]/g;
const hasPlaceholder = (v) => typeof v === "string" && /\[(?:DA COMPLETARE|DA VERIFICARE|da scrivere|da completare)/.test(v);

// Una scheda è nascosta solo se published: false.
// verify: true segnala dati da controllare; i segnaposto spariscono comunque dal sito pubblicato.
const isHidden = (d) => d.published === false;

export const COLLECTIONS = {
  progetti: { url: "projects", label: "Projects" },
  pubblicazioni: { url: "publications", label: "Publications" },
  didattica: { url: "teaching", label: "Teaching" },
  mostre: { url: "exhibitions", label: "Exhibitions" },
  talk: { url: "talks", label: "Talks" },
  prodotti: { url: "products", label: "Products" },
  ruoli: { url: "roles", label: "Roles" },
  temi: { url: "themes", label: "Themes" },
};

const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);

const startYear = (p) => {
  const m = String(p ?? "").match(/(19|20)\d\d/);
  return m ? Number(m[0]) : 0;
};

export default function (eleventyConfig) {
  // Riscrive i link assoluti quando il sito vive in un sottopercorso (PATH_PREFIX).
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("files");
  eleventyConfig.addPassthroughCopy("images");

  // Dati calcolati per ogni scheda delle collezioni.
  eleventyConfig.addGlobalData("eleventyComputed", {
    hidden: (d) => (d.collection_name ? isHidden(d) : false),
    permalink: (d) => {
      if (!d.collection_name) return d.permalink;
      if (isHidden(d) && !SHOW_DRAFTS) return false;
      const base = COLLECTIONS[d.collection_name].url;
      return `/${base}/${d.page.fileSlug}/`;
    },
    eleventyExcludeFromCollections: (d) =>
      d.collection_name ? isHidden(d) && !SHOW_DRAFTS : d.eleventyExcludeFromCollections,
  });

  // Una collezione per cartella, ordinata dal più recente.
  for (const name of Object.keys(COLLECTIONS)) {
    eleventyConfig.addCollection(name, (api) =>
      api
        .getFilteredByGlob(`_${name}/*.md`)
        .sort((a, b) => startYear(b.data.period) - startYear(a.data.period) || a.data.title.localeCompare(b.data.title))
    );
  }
  eleventyConfig.addCollection("schede", (api) =>
    Object.keys(COLLECTIONS)
      .filter((n) => n !== "temi")
      .flatMap((n) => api.getFilteredByGlob(`_${n}/*.md`))
  );

  // Filtri
  eleventyConfig.addFilter("clean", (v) => {
    if (Array.isArray(v)) return v.filter((x) => !hasPlaceholder(x));
    if (typeof v !== "string") return v;
    if (SHOW_DRAFTS) return v;
    const out = v.replace(/\s*\[(?:DA COMPLETARE|DA VERIFICARE|da scrivere|da completare)[^\]]*\]/g, "").trim();
    return out;
  });
  eleventyConfig.addFilter("byTheme", (items, theme) => (items || []).filter((i) => arr(i.data.themes).includes(theme)));
  eleventyConfig.addFilter("byKeyword", (items, kw) => (items || []).filter((i) => arr(i.data.keywords).includes(kw)));
  eleventyConfig.addFilter("byProject", (items, slug) => (items || []).filter((i) => arr(i.data.projects).includes(slug)));
  eleventyConfig.addFilter("byType", (items, ...types) => (items || []).filter((i) => types.includes(i.data.type)));
  eleventyConfig.addFilter("byStatus", (items, ...st) => (items || []).filter((i) => st.includes(i.data.status)));
  eleventyConfig.addFilter("notStatus", (items, ...st) => (items || []).filter((i) => !st.includes(i.data.status)));
  eleventyConfig.addFilter("bySlug", (items, slugs) => (items || []).filter((i) => (slugs || []).includes(i.page.fileSlug)));
  eleventyConfig.addFilter("featured", (items) => (items || []).filter((i) => i.data.featured));
  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));
  eleventyConfig.addFilter("label", (key) => String(key || "").replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()));
  eleventyConfig.addFilter("collectionLabel", (name) => COLLECTIONS[name]?.label || name);
  eleventyConfig.addFilter("groupByType", (items) => {
    const g = {};
    for (const i of items || []) (g[i.data.type || "other"] ||= []).push(i);
    return Object.entries(g);
  });
  eleventyConfig.addFilter("md", (v) => md.renderInline(String(v || "")));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));

  // Nel sito pubblicato i segnaposto spariscono dal testo,
  // insieme ai paragrafi, punti elenco e titoli rimasti vuoti.
  eleventyConfig.addTransform("placeholders", function (content) {
    if (SHOW_DRAFTS || !(this.page.outputPath || "").endsWith(".html")) return content;
    let html = content.replace(/\s*\[(?:DA COMPLETARE|DA VERIFICARE|da scrivere|da completare)[^\]]*\]/g, "");
    html = html.replace(/<(p|li)>\s*(?:[:.,;–—-]\s*)?<\/\1>/g, "");
    html = html.replace(/<ul>\s*<\/ul>/g, "");
    html = html.replace(/<h2[^>]*>[^<]*<\/h2>\s*(?=<h2|<\/div>|<\/article|$)/g, "");
    return html;
  });

  return {
    pathPrefix: process.env.PATH_PREFIX || "/",
    dir: { input: ".", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}
