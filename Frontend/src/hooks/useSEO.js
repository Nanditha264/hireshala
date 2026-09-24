import { useEffect } from "react";

export function useSEO({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogType = "website",
  twitterCard = "summary_large_image",
  schema
}) {
  useEffect(() => {
    // 1. Title tag
    if (title) {
      document.title = title;
    }

    // Helper to find or create meta tag
    const setMetaTag = (attrName, attrVal, contentVal) => {
      if (!contentVal) return;
      let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute("content", contentVal);
    };

    // Helper to find or create link tag
    const setLinkTag = (relVal, hrefVal) => {
      if (!hrefVal) return;

      // Sanitize URL: prevent DOM XSS by only allowing http, https, or relative protocols
      const cleanHref = hrefVal.trim();
      if (!/^https?:\/\/|^\//i.test(cleanHref)) {
        return;
      }

      let el = document.querySelector(`link[rel="${relVal}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", relVal);
        document.head.appendChild(el);
      }
      el.setAttribute("href", cleanHref);
    };

    // 2. Meta description
    setMetaTag("name", "description", description);

    // 3. Canonical Link
    setLinkTag("canonical", canonical);

    // 4. Open Graph Tags
    setMetaTag("property", "og:title", ogTitle || title);
    setMetaTag("property", "og:description", ogDescription || description);
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:url", canonical);
    setMetaTag("property", "og:site_name", "HireShala");

    // 5. Twitter Card Tags
    setMetaTag("name", "twitter:card", twitterCard);
    setMetaTag("name", "twitter:title", ogTitle || title);
    setMetaTag("name", "twitter:description", ogDescription || description);

    // 6. JSON-LD Schema
    let schemaScript = document.getElementById("json-ld-schema");
    if (schema) {
      if (!schemaScript) {
        schemaScript = document.createElement("script");
        schemaScript.id = "json-ld-schema";
        schemaScript.type = "application/ld+json";
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schema);
    } else {
      if (schemaScript) {
        schemaScript.remove();
      }
    }

    // Cleanup logic if needed, but normally title/meta updates on next page load.
    return () => {
      const currentSchemaScript = document.getElementById("json-ld-schema");
      if (currentSchemaScript) {
        currentSchemaScript.remove();
      }
    };
  }, [title, description, canonical, ogTitle, ogDescription, ogType, twitterCard, schema]);
}
