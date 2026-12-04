import Job, { JOB_STATUS } from "../../../job/models/job.model.js";
import Internship, { INTERNSHIP_STATUS } from "../../../internship/models/internship.model.js";

export const buildJobVacancyPipeline = (now = new Date()) => [
  {
    $match: {
      status: JOB_STATUS.PUBLISHED,
      $or: [
        { applicationEndDate: null },
        { applicationEndDate: { $exists: false } },
        { applicationEndDate: { $gte: now } },
      ],
    },
  },
  {
    $group: {
      _id: null,
      totalOpenings: {
        $sum: "$numberOfOpenings",
      },
      totalVacancies: {
        $sum: 1,
      },
    },
  },
];

export const buildInternshipVacancyPipeline = (now = new Date()) => [
  {
    $match: {
      status: INTERNSHIP_STATUS.PUBLISHED,
      isActive: true,
      applicationDeadline: { $gte: now },
    },
  },
  {
    $group: {
      _id: null,
      totalOpenings: {
        $sum: "$numberOfOpenings",
      },
      totalVacancies: {
        $sum: 1,
      },
    },
  },
];

const getAggregateTotals = (rows) => {
  const row = rows?.[0];
  return {
    totalOpenings: Number.isFinite(row?.totalOpenings) ? row.totalOpenings : 0,
    totalVacancies: Number.isFinite(row?.totalVacancies) ? row.totalVacancies : 0,
  };
};

export const getVacancySummary = async () => {
  const now = new Date();
  const [jobRows, internshipRows] = await Promise.all([
    Job.aggregate(buildJobVacancyPipeline(now)),
    Internship.aggregate(buildInternshipVacancyPipeline(now)),
  ]);

  const jobs = getAggregateTotals(jobRows);
  const internships = getAggregateTotals(internshipRows);

  return {
    totalOpenings: jobs.totalOpenings + internships.totalOpenings,
    totalVacancies: jobs.totalVacancies + internships.totalVacancies,
  };
};
