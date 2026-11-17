import assert from "node:assert/strict";
import test from "node:test";
import {
  MAX_LOGO_SIZE_BYTES,
  validateWebsiteLogoPayload,
} from "../src/modules/company/utils/websiteLogo.validation.js";

const SMALL_PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9WlW8lAAAAAASUVORK5CYII=";

const logoUrl = (mime, encoded) => "data:" + mime + ";base64," + encoded;

test("accepts a valid PNG Data URL below the 2048 KiB limit", () => {
  assert.doesNotThrow(() => validateWebsiteLogoPayload({ logoUrl: logoUrl("image/png", SMALL_PNG) }));
});

test("enforces the exact decoded-byte limit", () => {
  const bytes = Buffer.alloc(MAX_LOGO_SIZE_BYTES);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(bytes);
  bytes.write("IHDR", 12, "ascii");
  const atLimit = logoUrl("image/png", bytes.toString("base64"));
  assert.doesNotThrow(() => validateWebsiteLogoPayload({ logoUrl: atLimit }));

  const overLimitBytes = Buffer.alloc(MAX_LOGO_SIZE_BYTES + 1);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(overLimitBytes);
  overLimitBytes.write("IHDR", 12, "ascii");
  assert.throws(
    () => validateWebsiteLogoPayload({ logoUrl: logoUrl("image/png", overLimitBytes.toString("base64")) }),
    (error) => error.statusCode === 413 && /2048 KB/.test(error.message),
  );
});

test("rejects unsupported MIME types and malformed base64", () => {
  assert.throws(() => validateWebsiteLogoPayload({ logoUrl: logoUrl("image/gif", SMALL_PNG) }), /supported image MIME/);
  assert.throws(() => validateWebsiteLogoPayload({ logoUrl: "data:image/png;base64,not_base64!" }), /supported image MIME/);
});

test("rejects image bytes that do not match the declared MIME type", () => {
  assert.throws(() => validateWebsiteLogoPayload({ logoUrl: logoUrl("image/jpeg", SMALL_PNG) }), /does not match its JPEG/);
});

test("validates both logo fields while preserving existing remote image URLs", () => {
  assert.doesNotThrow(() => validateWebsiteLogoPayload({ logo: "https://cdn.example.test/logo.png" }));
  assert.throws(
    () => validateWebsiteLogoPayload({ logoUrl: "", logo: logoUrl("image/png", "AAAA=") }),
    /supported image MIME/,
  );
  assert.doesNotThrow(() => validateWebsiteLogoPayload({ logoUrl: "" }));
});
