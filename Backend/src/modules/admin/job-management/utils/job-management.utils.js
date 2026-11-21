import {Parser } from "json2csv";


const escapeRegExp = (value) =>
 String(value).replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

export const buildJobQuery = (query) => {
    const { status , workMode , jobType , search } = query;
    // Managed (premium) jobs have their own section; only company-posted jobs show here.
    const queryObject = { postedByType: { $ne: "MANAGED_BY_HIRESHALA" } };

    if (status) {
        queryObject.status = status;
    }

    if (workMode) {
        queryObject.workMode = workMode;
    }

    if (jobType) {
        queryObject.jobType = jobType;
    }

    if (search) {
        const pattern = new RegExp(escapeRegExp(String(search).trim()), "i");

        queryObject.$or = [
            { title: pattern },
            { description: pattern }
        ];
    }

    return queryObject;
}


export const convertToCSV = (jobs) => {
    const data = jobs.map((job) => ({
      JobTitle: job.title || job.jobTitle || "",
      Company: job.company || job.companyId?.organizationName || job.companyId?.name || "",
      Mode: job.workMode || job.mode || "",
      Experience: job.experience || "",
      Package: job.package || "",
      PostedDate: job.createdAt ? new Date(job.createdAt).toISOString().split('T')[0] : "",
      Status: job.status || "",
      Applications: job.applicationCount ?? job.application ?? 0,
    }));

    const parser = new Parser();

    const csv = parser.parse(data);

    return csv;
};