export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://takwijzer.nl/sitemap.xml",
    host: "https://takwijzer.nl",
  };
}
