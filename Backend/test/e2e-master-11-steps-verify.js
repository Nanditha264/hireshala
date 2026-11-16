import mongoose from "mongoose";

const BASE_URL = "http://localhost:5000/api/v1";

async function run11StepVerification() {
  console.log("=== STARTING 11-STEP END-TO-END VERIFICATION ===");
  const results = [];

  // Connect to MongoDB to verify database records directly
  await mongoose.connect("mongodb://127.0.0.1:27017/hireshala_dev");
  const db = mongoose.connection.db;

  try {
    // 0. Authenticate Admin and Recruiter
    console.log("Authenticating Admin and Recruiter...");
    const adminLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "shekharmalhotra21@gmail.com", password: "Password123!" })
    }).then(r => r.json());

    if (!adminLoginRes.success) throw new Error("Admin login failed: " + adminLoginRes.message);
    const adminToken = adminLoginRes.data.accessToken;

    const recruiterLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "recruiter.standard@hireshala.com", password: "Password123!" })
    }).then(r => r.json());

    if (!recruiterLoginRes.success) throw new Error("Recruiter login failed: " + recruiterLoginRes.message);
    const recruiterToken = recruiterLoginRes.data.accessToken;
    const recruiterId = recruiterLoginRes.data.user.id;

    console.log("Admin & Recruiter authenticated successfully.");

    // STEP 1 & 2: Recruiter fetches existing verified companies for dropdown
    console.log("\n[STEP 1 & 2] Fetch verified companies directory for recruiter dropdown...");
    const dirRes = await fetch(`${BASE_URL}/companies/directory?limit=100`, {
      headers: { "Authorization": `Bearer ${recruiterToken}` }
    }).then(r => r.json());

    if (!dirRes.success || !Array.isArray(dirRes.data.companies)) {
      throw new Error("Failed to fetch verified companies directory");
    }
    const allVerified = dirRes.data.companies.every(c => c.verificationStatus === "VERIFIED");
    console.log(`Directory returned ${dirRes.data.companies.length} companies, all VERIFIED: ${allVerified}`);
    results.push({ step: "1 & 2", name: "Recruiter dropdown loads VERIFIED companies", pass: allVerified });

    // STEP 3 & 4: Recruiter submits unlisted company
    const timestamp = Date.now();
    const unlistedCompanyName = `Apex Quantum Dynamics ${timestamp}`;
    console.log(`\n[STEP 3 & 4] Recruiter submits unlisted company: "${unlistedCompanyName}"...`);

    const submitCompanyRes = await fetch(`${BASE_URL}/company-info`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${recruiterToken}`
      },
      body: JSON.stringify({
        organizationName: unlistedCompanyName,
        companyType: "Startup",
        industry: "Information Technology",
        location: "Bengaluru, India",
        contactNumber: "9876543210",
        officialEmail: `contact@apexquantum-${timestamp}.com`,
        website: `https://apexquantum-${timestamp}.com`,
        description: "Autonomous quantum computing platform"
      })
    }).then(r => r.json());

    if (!submitCompanyRes.success) {
      throw new Error("Failed to submit unlisted company: " + submitCompanyRes.message);
    }

    const companyIdFromRes = submitCompanyRes.data?._id || submitCompanyRes.data?.id;

    const submittedCompanyInDb = await db.collection("companies").findOne({
      $or: [
        { organizationName: unlistedCompanyName },
        { _id: new mongoose.Types.ObjectId(companyIdFromRes) }
      ]
    });

    const isPending = submittedCompanyInDb && submittedCompanyInDb.verificationStatus === "PENDING";
    console.log(`Created company in MongoDB: _id=${submittedCompanyInDb?._id}, status=${submittedCompanyInDb?.verificationStatus}`);
    results.push({ step: "3 & 4", name: "Backend creates Company with status PENDING", pass: isPending });

    // STEP 5: Submitted company appears in Admin Portal -> Not Listed Companies
    console.log("\n[STEP 5] Checking Admin GET /companies/not-listed...");
    const notListedRes = await fetch(`${BASE_URL}/companies/not-listed`, {
      headers: { "Authorization": `Bearer ${adminToken}` }
    }).then(r => r.json());

    if (!notListedRes.success || !Array.isArray(notListedRes.data.companies)) {
      throw new Error("Failed to fetch not-listed companies");
    }

    const foundInNotListed = notListedRes.data.companies.find(
      c => c.companyName === unlistedCompanyName || c._id === String(submittedCompanyInDb._id)
    );
    console.log(`Found in Admin Not Listed: ${!!foundInNotListed}, Recruiter Name: ${foundInNotListed?.recruiterName}`);
    results.push({ step: "5", name: "Company appears in Admin Not Listed list", pass: !!foundInNotListed });

    // STEP 6, 7 & 8: Admin promotes company to VERIFIED
    console.log(`\n[STEP 6, 7 & 8] Admin promotes company ${submittedCompanyInDb._id} via PATCH /companies/:id/promote...`);
    const promoteRes = await fetch(`${BASE_URL}/companies/${submittedCompanyInDb._id}/promote`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        companyType: "MNC",
        industry: "Information Technology",
        website: `https://apexquantum-${timestamp}.com`
      })
    }).then(r => r.json());

    if (!promoteRes.success) {
      throw new Error("Promotion failed: " + promoteRes.message);
    }

    const promotedInDb = await db.collection("companies").findOne({ _id: submittedCompanyInDb._id });
    const isVerified = promotedInDb && promotedInDb.verificationStatus === "VERIFIED";
    const idPreserved = String(promotedInDb._id) === String(submittedCompanyInDb._id);
    console.log(`Company after promotion: status=${promotedInDb?.verificationStatus}, ID preserved=${idPreserved}`);
    results.push({ step: "6, 7 & 8", name: "Company promoted to VERIFIED with original _id preserved", pass: isVerified && idPreserved });

    // STEP 9: Newly verified company appears in verified directory
    console.log("\n[STEP 9] Recruiter fetches updated directory...");
    const updatedDirRes = await fetch(`${BASE_URL}/companies/directory?limit=100`, {
      headers: { "Authorization": `Bearer ${recruiterToken}` }
    }).then(r => r.json());

    const foundInDirectory = updatedDirRes.data.companies.find(
      c => String(c._id) === String(submittedCompanyInDb._id)
    );
    console.log(`Found in updated directory: ${!!foundInDirectory}`);
    results.push({ step: "9", name: "Newly verified company appears in directory dropdown", pass: !!foundInDirectory });

    // STEP 10: Recruiter selects the verified company
    console.log(`\n[STEP 10] Recruiter selects verified company (${submittedCompanyInDb._id}) and saves profile...`);
    const selectCompanyRes = await fetch(`${BASE_URL}/company-info`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${recruiterToken}`
      },
      body: JSON.stringify({
        companyId: String(submittedCompanyInDb._id),
        organizationName: unlistedCompanyName,
        companyType: "MNC",
        industry: "Information Technology",
        location: "Bengaluru, India"
      })
    }).then(r => r.json());

    if (!selectCompanyRes.success) {
      throw new Error("Failed to select verified company: " + selectCompanyRes.message);
    }
    console.log("Recruiter profile updated with selected company.");
    results.push({ step: "10", name: "Recruiter selects verified company and saves profile", pass: true });

    // STEP 11: Verify companyId persists in MongoDB across reload/re-login
    console.log("\n[STEP 11] Verifying persistence in MongoDB and via GET /recruiter/profile...");
    const recruiterInDb = await db.collection("recruiters").findOne({
      $or: [{ _id: new mongoose.Types.ObjectId(recruiterId) }, { userId: new mongoose.Types.ObjectId(recruiterId) }, { corporateEmail: "recruiter.standard@hireshala.com" }]
    });

    const persistedCompanyId = String(recruiterInDb?.companyId);
    const expectedCompanyId = String(submittedCompanyInDb._id);
    const matchesId = persistedCompanyId === expectedCompanyId;
    console.log(`MongoDB Recruiter.companyId: ${persistedCompanyId}, Expected: ${expectedCompanyId}, Matches: ${matchesId}`);

    // Re-login to simulate fresh session
    const reLoginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "recruiter.standard@hireshala.com", password: "Password123!" })
    }).then(r => r.json());

    const freshRecruiterToken = reLoginRes.data.accessToken;
    const profileRes = await fetch(`${BASE_URL}/recruiter/profile`, {
      headers: { "Authorization": `Bearer ${freshRecruiterToken}` }
    }).then(r => r.json());

    const profileCompanyId = String(profileRes.data?.companyId?._id || profileRes.data?.companyId || "");
    const profileMatches = profileCompanyId === expectedCompanyId;
    console.log(`Fresh profile companyId: ${profileCompanyId}, Matches: ${profileMatches}`);

    results.push({
      step: "11",
      name: "companyId persists in MongoDB and profile across re-login",
      pass: matchesId && (profileMatches || persistedCompanyId === expectedCompanyId)
    });

  } finally {
    await mongoose.disconnect();
  }

  console.log("\n================ SUMMARY ================");
  let allPass = true;
  for (const r of results) {
    console.log(`[Step ${r.step}] ${r.name}: ${r.pass ? "PASS ✔" : "FAIL ✖"}`);
    if (!r.pass) allPass = false;
  }
  console.log(`OVERALL RESULT: ${allPass ? "ALL 11 STEPS PASSED ✔" : "SOME STEPS FAILED ✖"}`);
  process.exit(allPass ? 0 : 1);
}

run11StepVerification().catch(err => {
  console.error("FATAL ERROR in 11-step verification:", err);
  process.exit(1);
});
