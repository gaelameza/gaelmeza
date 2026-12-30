export default function (eleventyConfig) {
  // Static files copied as-is. The Experience page is the old one-page site, kept whole.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/experience");
  eleventyConfig.addPassthroughCopy("src/Gael-Meza-Resume.pdf");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/404.html");
  eleventyConfig.ignores.add("src/experience/**");
  eleventyConfig.ignores.add("src/404.html");
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
