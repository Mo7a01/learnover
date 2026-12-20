module.exports = function (eleventyConfig) {
  // Passthrough static assets (copied verbatim to the output root)
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("images");
  eleventyConfig.addPassthroughCopy("src/logo.png");
  eleventyConfig.addPassthroughCopy("src/logo.webp");
  eleventyConfig.addPassthroughCopy("src/study-timetable.pdf");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/app-ads.txt");
  eleventyConfig.addPassthroughCopy("src/admin");

  // Repo-root extras that live outside the Eleventy input dir. These exist
  // in the live repo (Dream app, privacy-policy folder, sales, CNAME) and
  // must be copied through untouched at deploy time. Paths here are
  // relative to the project root.
  eleventyConfig.addPassthroughCopy({ "Dream": "Dream" });
  eleventyConfig.addPassthroughCopy({ "privacy-policy": "privacy-policy" });
  eleventyConfig.addPassthroughCopy({ "sales": "sales" });
  eleventyConfig.addPassthroughCopy({ "CNAME": "CNAME" });

  // JSON pretty-print filter (2-space indent, matches the current site's JSON-LD)
  eleventyConfig.addFilter("json2", (value) => JSON.stringify(value, null, 2));

  // Compact JSON filter (the homepage's WebSite/BreadcrumbList LD is single-line)
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));

  // Image filename normalizer: the CMS image widget may store a public path
  // ("/images/foo.jpg") while the frontmatter uses bare filenames ("foo.jpg").
  // Strip any leading images/ prefix so templates always get the filename.
  eleventyConfig.addFilter("imgfile", (value) =>
    String(value || "").replace(/^\/?images\//, "")
  );

  // Articles in a category (keeps the master order)
  eleventyConfig.addFilter("byCat", (arr, slug) =>
    (arr || []).filter((a) => (a.data.categories || []).includes(slug))
  );

  // First n items
  eleventyConfig.addFilter("take", (arr, n) => (arr || []).slice(0, n));

  // Promo banners (house ads, NOT AdSense) inside article body HTML:
  // YouTube before the 1st <h3>, Facebook before the 3rd <h3>
  // (falls back to the 2nd <h3> if a body has fewer than 3 sections).
  // NOTE: the same two banner strings also live in src/_includes/promo.njk
  // (used by index.njk and by article.njk for the TikTok slot).
  // Keep both copies identical.
  const PROMO_YT =
    '<div class="cta promo"><div><h2>شاهد الشرح بالفيديو</h2><p>كل مقال ليه فيديو قصير على قناة Learn Over.</p></div><a class="yt" href="https://www.youtube.com/@Learnover" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>اشترك في القناة</a></div>';
  const PROMO_FB =
    '<div class="cta promo"><div><h2>تابعنا على فيسبوك</h2><p>ريلز ومنشورات جديدة كل يوم على صفحة Learn Over.</p></div><a class="fb" href="https://www.facebook.com/learnover" target="_blank" rel="noopener">تابع الصفحة</a></div>';
  eleventyConfig.addFilter("promoBanners", (content) => {
    let html = String(content || "");
    const heads = [...html.matchAll(/<h3/g)].map((m) => m.index);
    if (heads.length === 0) return html;
    // Insert from last to first so earlier offsets stay valid.
    if (heads.length >= 3) {
      html = html.slice(0, heads[2]) + PROMO_FB + html.slice(heads[2]);
    } else if (heads.length >= 2) {
      html = html.slice(0, heads[1]) + PROMO_FB + html.slice(heads[1]);
    }
    html = html.slice(0, heads[0]) + PROMO_YT + html.slice(heads[0]);
    return html;
  });

  // Articles collection, sorted by the explicit master order in frontmatter
  eleventyConfig.addCollection("articles", (collectionApi) => {
    return collectionApi
      .getFilteredByGlob("src/articles/*.md")
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999));
  });

  // Lookup table: slug -> article page object (for related cards / prev-next)
  eleventyConfig.addCollection("articlesBySlug", (collectionApi) => {
    const map = {};
    for (const a of collectionApi.getFilteredByGlob("src/articles/*.md")) map[a.fileSlug] = a;
    return map;
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
};
