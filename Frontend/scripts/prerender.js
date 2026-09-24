import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { mockJobs } from "../src/features/jobs/mock/jobs.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");
const indexPath = path.join(distDir, "index.html");

// Change this to your actual production domain if different.
const siteUrl =
  process.env.VITE_SITE_URL || "https://hireshala.vercel.app";

const ogImage = `${siteUrl}/og-image.png`;

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value = "", maxLength = 160) {
  return String(value)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function createJobMeta(job) {
  const url = `${siteUrl}/jobs/${job.slug}`;

  const title = `${job.title} at ${job.company} | HireShala`;

  const description = cleanText(
    `${job.description} Location: ${job.location}. Package: ${job.package}. Work mode: ${job.workMode}.`
  );

  const ogTitle = `${job.title} at ${job.company}`;

  const ogDescription = cleanText(
    `${job.title} at ${job.company} — ${job.location}. ${job.package}. ${job.workMode}.`
  );

  return {
    url,
    title,
    description,
    ogTitle,
    ogDescription,
  };
}

function createJobMetaTags(job) {
  const {
    url,
    title,
    description,
    ogTitle,
    ogDescription,
  } = createJobMeta(job);

  return `
    <title>${escapeHtml(title)}</title>

    <meta
      name="description"
      content="${escapeHtml(description)}"
    />

    <link
      rel="canonical"
      href="${escapeHtml(url)}"
    />

    <!-- Open Graph -->
    <meta
      property="og:type"
      content="website"
    />

    <meta
      property="og:title"
      content="${escapeHtml(ogTitle)}"
    />

    <meta
      property="og:description"
      content="${escapeHtml(ogDescription)}"
    />

    <meta
      property="og:url"
      content="${escapeHtml(url)}"
    />

    <meta
      property="og:site_name"
      content="HireShala"
    />

    <meta
      property="og:image"
      content="${escapeHtml(ogImage)}"
    />

    <meta
      property="og:image:type"
      content="image/png"
    />

    <meta
      property="og:image:width"
      content="1200"
    />

    <meta
      property="og:image:height"
      content="630"
    />

    <meta
      property="og:image:alt"
      content="${escapeHtml(ogTitle)}"
    />

    <!-- Twitter / X -->
    <meta
      name="twitter:card"
      content="summary_large_image"
    />

    <meta
      name="twitter:title"
      content="${escapeHtml(ogTitle)}"
    />

    <meta
      name="twitter:description"
      content="${escapeHtml(ogDescription)}"
    />

    <meta
      name="twitter:image"
      content="${escapeHtml(ogImage)}"
    />
  `;
}

async function prerenderJobs() {
  console.log("🚀 Starting job prerendering...");

  const template = await fs.readFile(indexPath, "utf8");

  if (!Array.isArray(mockJobs)) {
    throw new Error("mockJobs is not an array.");
  }

  console.log(`📦 Found ${mockJobs.length} jobs.`);

  for (const job of mockJobs) {
    if (!job.slug) {
      console.warn(`⚠️ Skipping job ${job.id}: missing slug`);
      continue;
    }

    const jobDirectory = path.join(
      distDir,
      "jobs",
      job.slug
    );

    const outputPath = path.join(
      jobDirectory,
      "index.html"
    );

    await fs.mkdir(jobDirectory, {
      recursive: true,
    });

    let html = template;

    /*
     * Remove the default SEO metadata from index.html.
     * We will replace it with job-specific metadata.
     */

    html = html
      .replace(
        /<title>[\s\S]*?<\/title>/i,
        ""
      )
      .replace(
        /<meta\s+name=["']description["'][^>]*>/gi,
        ""
      )
      .replace(
        /<link\s+rel=["']canonical["'][^>]*>/gi,
        ""
      )
      .replace(
        /<meta\s+property=["']og:[^"']+["'][^>]*>/gi,
        ""
      )
      .replace(
        /<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi,
        ""
      );

    const metadata = createJobMetaTags(job);

    html = html.replace(
      "</head>",
      `${metadata}\n  </head>`
    );

    await fs.writeFile(
      outputPath,
      html,
      "utf8"
    );

    console.log(
      `✅ Generated: /jobs/${job.slug}`
    );
  }

  console.log("🎉 Job prerendering completed.");
}

prerenderJobs().catch((error) => {
  console.error("❌ Job prerendering failed:");
  console.error(error);
  process.exit(1);
});