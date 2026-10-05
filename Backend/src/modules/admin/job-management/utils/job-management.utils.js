import {Parser } from "json2csv";


const escapeRegExp = (value) =>
 String(value).replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

export const buildJobQuery = (query) => {
    const { status , workMode , jobType , search } = query;
    const queryObject = {};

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
      JobTitle: job.title,
      Company: job.companyId?.name || "",
      Mode: job.mode,
      Experience: job.experience,
      Package: job.package,
      PostedDate: job.createdAt,
      Status: job.status,
      Applications: job.applicationCount || 0,
    }));

    const parser = new Parser();

    const csv = parser.parse(data);

    return csv
}