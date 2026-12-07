import { getVacanciesList, getVacancySummary } from "../repositories/vacancies.repository.js";

export const getVacancySummaryService = async () => getVacancySummary();

export const getVacanciesListService = async () => getVacanciesList();
