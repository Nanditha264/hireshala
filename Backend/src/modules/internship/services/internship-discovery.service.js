import ApiError from "../../../utils/apiError.util.js";
import { INTERNSHIP_ERROR_CODES as CODES, logUnexpected } from "../utils/internship.utils.js";
import { cached, cacheKey } from "../utils/internship.cache.js";
import {
  getFilterOptions,
  getSuggestions,
  getTrending,
  getClosingSoon,
  countClosingSoon,
  findPublishedInternship,
  getSimilar,
  companyExists,
  getCompanyInternships,
  countCompanyInternships,
} from "../repositories/internship-discovery.repository.js";

const pagination = (page, limit, total) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit),
});

const run = async (label, fn) => {
  try {
    return await fn();
  } catch (error) {
    logUnexpected(label, error);
    throw error;
  }
};

const pairs = (rows = []) => rows.map((row) => ({ value: row._id, count: row.count }));

export const getFiltersService = () =>
  run("Failed to fetch internship filters", () => cached(cacheKey("filters"), async () => {
    const data = await getFilterOptions();
    const stipend = data.stipend?.[0];

    return {
      total: data.total?.[0]?.count || 0,
      departments: pairs(data.departments),
      categories: pairs(data.categories),
      locations: pairs(data.locations),
      workModes: pairs(data.workModes),
      durations: pairs(data.durations),
      stipend: { min: stipend?.min ?? 0, max: stipend?.max ?? 0 },
    };
  }));

export const getSuggestionsService = (q) =>
  run("Failed to fetch internship suggestions", () => getSuggestions(q));

export const getTrendingService = (query) =>
  run("Failed to fetch trending internships", () =>
    cached(cacheKey("trending", query), async () => ({
      internships: await getTrending(query),
    })));

export const getClosingSoonService = (query) =>
  run("Failed to fetch closing-soon internships", () => cached(cacheKey("closing-soon", query), async () => {
    const [internships, total] = await Promise.all([
      getClosingSoon(query),
      countClosingSoon(query),
    ]);

    return { internships, pagination: pagination(query.page, query.limit, total) };
  }));

export const getSimilarService = (internshipId, { limit }) =>
  run("Failed to fetch similar internships", async () => {
    const internship = await findPublishedInternship(internshipId);

    if (!internship) {
      throw new ApiError(404, "Internship not found.", CODES.NOT_FOUND);
    }

    return { internships: await getSimilar(internship, limit) };
  });

export const getCompanyInternshipsService = (companyId, { page, limit }) =>
  run("Failed to fetch company internships", async () => {
    if (!(await companyExists(companyId))) {
      throw new ApiError(404, "Company not found.", CODES.COMPANY_NOT_FOUND);
    }

    const [internships, total] = await Promise.all([
      getCompanyInternships(companyId, { page, limit }),
      countCompanyInternships(companyId),
    ]);

    return { internships, pagination: pagination(page, limit, total) };
  });
