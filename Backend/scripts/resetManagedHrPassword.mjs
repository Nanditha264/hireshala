/**
 * Script to reset the password for a Managed HR account directly in MongoDB.
 * Usage: node scripts/resetManagedHrPassword.mjs <email> <newPassword>
 * Example: node scripts/resetManagedHrPassword.mjs harleensingh@hireshala.com "harleensingh@hireshala2026"
 */
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from backend root
dotenv.config({ path: resolve(__dirname, "../.env") });

const MONGO_URI = process.env.MONGO_URI || process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/hireshala";

const email = process.argv[2];
const newPassword = process.argv[3];

if (!email || !newPassword) {
  console.error("Usage: node scripts/resetManagedHrPassword.mjs <email> <newPassword>");
  process.exit(1);
}

if (newPassword.length < 6) {
  console.error("Password must be at least 6 characters.");
  process.exit(1);
}

async function run() {
  try {
    console.log(`Connecting to MongoDB: ${MONGO_URI}`);
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB.");

    const normalizedEmail = email.toLowerCase().trim();

    // Generate proper bcrypt hash (60 chars)
    const hash = await bcrypt.hash(newPassword, 12);
    console.log(`Generated hash length: ${hash.length} chars`);
    console.log(`Hash: ${hash}`);

    if (hash.length !== 60) {
      console.error("ERROR: Hash length is not 60! Something is wrong with bcrypt.");
      process.exit(1);
    }

    // Update directly in collection to bypass Mongoose validators
    const result = await mongoose.connection.db.collection("users").updateOne(
      { email: normalizedEmail },
      { $set: { password: hash } }
    );

    if (result.matchedCount === 0) {
      console.error(`No user found with email: ${normalizedEmail}`);
      process.exit(1);
    }

    console.log(`\n✅ Password reset successfully for: ${normalizedEmail}`);
    console.log(`   Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);

    // Verify the stored hash
    const user = await mongoose.connection.db.collection("users").findOne(
      { email: normalizedEmail },
      { projection: { password: 1, email: 1, isActive: 1, isEmailVerified: 1, role: 1 } }
    );

    if (user) {
      console.log(`\nVerification:`);
      console.log(`  Email: ${user.email}`);
      console.log(`  Role: ${user.role}`);
      console.log(`  isActive: ${user.isActive}`);
      console.log(`  isEmailVerified: ${user.isEmailVerified}`);
      console.log(`  Password hash length: ${user.password?.length} chars`);

      const matches = await bcrypt.compare(newPassword, user.password);
      console.log(`  Password compare test: ${matches ? "✅ PASS" : "❌ FAIL"}`);
    }

  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB.");
  }
}

run().catch((err) => {
  console.error("Unhandled error:", err);
  process.exit(1);
});
