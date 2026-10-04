import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../../../components/Common_ui/SearchBar/SearchBar";
import TrackerHeader from "./components/TrackerHeader";
import NoteBanner from "./components/NoteBanner";
import ApplicationTabs from "./components/ApplicationTabs";
import HireShalaServices from "./components/HireShalaServices";
import { applications as defaultApplications } from "./data/applicationData";
import { getCandidateApplications } from "../../../services/candidate/applicationServices";
import { getPublicJobs } from "../../../services/jobs/publicJobService";
import { getPublicInternships } from "../../../services/internship/publicInternshipService";
import { formatPackageStr } from "../../../utils/helper/detailsDataHelper";

const extractUrl = (val) => {
  if (!val) return null;
  if (typeof val === "string" && val.trim()) return val.trim();
  return val?.url || val?.secure_url || val?.src || null;
};

const extractLogoFromSources = (targetOpp, item) => {
  const logoSources = [
    targetOpp?.companyId?.logo,
    targetOpp?.companyId?.companyLogo,
    targetOpp?.companyId?.logoUrl,
    item?.companyId?.logo,
    item?.companyId?.companyLogo,
    item?.companyId?.logoUrl,
    targetOpp?.companyLogo,
    targetOpp?.logo,
    targetOpp?.logoUrl,
    item?.companyLogo,
    item?.logo,
    item?.logoUrl,
    targetOpp?.companyDetails?.logo,
    targetOpp?.companyDetails?.companyLogo,
    item?.companyDetails?.logo,
    item?.companyDetails?.companyLogo,
    targetOpp?.recruiterId?.logo,
    targetOpp?.recruiterId?.companyLogo,
    item?.recruiterId?.logo,
    item?.recruiterId?.companyLogo,
  ];

  for (const src of logoSources) {
    const url = extractUrl(src);
    if (url) return url;
  }
  return "";
};

const extractCompanyNameFromSources = (targetOpp, item) => {
  const compNameSources = [
    targetOpp?.companyId?.organizationName,
    targetOpp?.companyId?.companyName,
    targetOpp?.companyId?.name,
    item?.companyId?.organizationName,
    item?.companyId?.companyName,
    item?.companyId?.name,
    targetOpp?.organizationName,
    targetOpp?.companyName,
    item?.organizationName,
    item?.companyName,
    targetOpp?.companyDetails?.organizationName,
    targetOpp?.companyDetails?.companyName,
    item?.companyDetails?.organizationName,
    item?.companyDetails?.companyName,
    targetOpp?.recruiterId?.organizationName,
    targetOpp?.recruiterId?.companyName,
    item?.recruiterId?.organizationName,
    item?.recruiterId?.companyName,
    (targetOpp?.company && targetOpp.company !== "HireShala Partner" && targetOpp.company !== "HireShala" ? targetOpp.company : null),
    (item?.company && item.company !== "HireShala Partner" && item.company !== "HireShala" ? item.company : null),
  ];

  for (const name of compNameSources) {
    if (name && typeof name === "string" && name.trim()) {
      return name.trim();
    }
  }
  return "HireShala";
};

const formatSalary = (targetOpp) => {
  return formatPackageStr(targetOpp?.package, targetOpp?.stipend, targetOpp?.internshipType);
};

const formatLocation = (location) => {
  if (!location) return "India";
  if (typeof location === "string") return location;
  const city = location.city || "";
  const state = location.state ? `, ${location.state}` : "";
  return `${city}${state}` || "India";
};

const formatAppRecord = (item, idx, oppMap) => {
  const isJob = item?.applicationType === "JOB" || Boolean(item?.jobId);
  const oppRef = item?.jobId || item?.internshipId || {};
  const oppId = typeof oppRef === "string" ? oppRef : oppRef?._id;
  const fullOpp = (oppId && oppMap.get(String(oppId))) || (typeof oppRef === "object" ? oppRef : {});
  const targetOpp = { ...oppRef, ...fullOpp };

  const logo = extractLogoFromSources(targetOpp, item);
  const compName = extractCompanyNameFromSources(targetOpp, item);
  const sal = formatSalary(targetOpp);
  const loc = formatLocation(targetOpp?.location);

  return {
    id: item?._id || idx + 1,
    _id: item?._id,
    slug: targetOpp?._id || item?._id,
    logo,
    companyName: compName,
    jobTitle: targetOpp?.title || (isJob ? "Job Opening" : "Internship"),
    location: loc,
    salary: sal,
    employmentType: isJob ? "Full-Time" : "Internship",
    appliedDate: item?.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Recently",
    status: item?.status ? item.status.toLowerCase() : "pending",
    type: isJob ? "job" : "internship",
    rawApplication: item,
    companyId: targetOpp?.companyId || item?.companyId,
  };
};

const buildOppMap = (resJobs, resInternships) => {
  const rawJobs = resJobs?.data?.data?.jobs || resJobs?.data?.jobs || (Array.isArray(resJobs?.data?.data) ? resJobs.data.data : []);
  const rawInternships = resInternships?.data?.data?.internships || resInternships?.data?.internships || (Array.isArray(resInternships?.data?.data) ? resInternships.data.data : []);

  const oppMap = new Map();
  [...rawJobs, ...rawInternships].forEach((opp) => {
    if (opp?._id) {
      oppMap.set(String(opp._id), opp);
    }
  });
  return oppMap;
};

const Application = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchValue = searchParams.get("search") || "";
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [applicationsList, setApplicationsList] = useState([]);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      getCandidateApplications(),
      getPublicJobs({ limit: 50 }),
      getPublicInternships({ limit: 50 }),
    ])
      .then(([resApps, resJobs, resInternships]) => {
        const rawApps = resApps?.data?.data?.applications || resApps?.data?.applications || (Array.isArray(resApps?.data?.data) ? resApps.data.data : []);
        const oppMap = buildOppMap(resJobs, resInternships);

        if (resApps?.success && Array.isArray(rawApps) && rawApps.length > 0) {
          const formatted = rawApps.map((item, idx) => formatAppRecord(item, idx, oppMap));
          setApplicationsList(formatted);
        } else {
          setApplicationsList([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching applications:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const handleSearchChange = (event) => {
    const nextSearchParams = new URLSearchParams(searchParams);
    const value = event.target.value;
    if (value) {
      nextSearchParams.set("search", value);
    } else {
      nextSearchParams.delete("search");
    }
    setSearchParams(nextSearchParams, { replace: true });
  };

  const filteredApplications = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) {
      return applicationsList;
    }
    return applicationsList.filter((application) => {
      const searchableText = [
        application.jobTitle,
        application.companyName,
        application.location,
        application.employmentType,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchValue, applicationsList]);

  return (
    <main className="box-border min-h-screen w-full min-w-0 overflow-x-hidden bg-[#FFFFFF]">
      <div className="box-border flex min-w-0 w-full flex-col gap-6 px-6 py-6">
        {/* Mobile Search Bar (Hidden on Desktop) */}
        <div className="block lg:hidden w-full">
          <SearchBar
            value={searchValue}
            onChange={handleSearchChange}
            placeholder="Search by role, locations, company..."
          />
        </div>
        {/* Tracker Header */} <TrackerHeader activeTab={activeTab} setActiveTab={setActiveTab} />
        {/* Note Banner */} <NoteBanner />
        {/* Applications / Tabs */} <ApplicationTabs applications={filteredApplications} activeTab={activeTab} setActiveTab={setActiveTab} isLoading={isLoading} />
        <HireShalaServices />
      </div>
    </main>
  );
};

export default Application;