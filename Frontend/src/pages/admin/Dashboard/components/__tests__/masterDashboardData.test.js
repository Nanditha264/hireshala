import { describe, it, expect } from "vitest";
// TODO: change this path to wherever your constants file lives
import * as data from "../../data/masterDashboardData";

const {
  MODEL_WISE_BUSINESS_CARDS,
  PLATFORM_OVERVIEW_CARDS,
  REVENUE_KPI_CARDS,
  REVENUE_GROWTH_SERIES,
  SERVICE_DONUT_SLICES,
  SERVICE_REVENUE_BREAKDOWN,
  MANAGED_HIRING_PERIOD_DATA,
  HR_PERFORMANCE_RANKINGS,
  INTERVIEW_STATUS_METRICS,
  JOBS_INTERNSHIP_KPI_CARDS,
  OPPORTUNITY_STATUS_ROWS,
  LIVE_VACANCY_KPI_CARDS,
  VACANCY_TYPE_DISTRIBUTION,
  WORK_MODE_DISTRIBUTION,
  VACANCY_INVENTORY_ROWS,
  CANDIDATE_ACTIVITY_KPI_CARDS,
  CANDIDATE_PREFERENCES_ROWS,
  PLATFORM_ACTIVITY_SUMMARY,
  RECRUITER_ANALYTICS_KPI_CARDS,
  RECRUITER_PLAN_COMPANIES,
  ENQUIRY_KPI_CARDS,
  ENQUIRY_SOURCE_ROWS,
  COLLEGE_PARTNERSHIP_KPI_CARDS,
  COLLEGE_PIPELINE_ROWS,
  PENDING_TASKS_LIST,
  BUSINESS_FOLLOWUP_LIST,
  RECENT_ADMIN_ACTIVITIES,
  SYSTEM_HEALTH_ROWS,
  QUICK_ADMIN_ACTIONS,
} = data;

// "₹1,25,958" -> 125958, "211*" -> 211, "17.3%" -> 17.3
const num = (v) => Number(String(v).replace(/[^0-9.]/g, ""));
const sum = (arr, fn = (x) => x) => arr.reduce((a, b) => a + fn(b), 0);
const byId = (arr, id) => arr.find((x) => x.id === id);
const metric = (card, label) => num(card.metrics.find((m) => m.label === label).value);

const HEX = /^#[0-9A-Fa-f]{6}$/;
const TONES = ["emerald", "blue", "slate", "amber", "purple", "rose", "indigo", "teal"];

const allCollections = Object.entries(data).filter(([, v]) => Array.isArray(v));

describe("exports", () => {
  it("every array export is non-empty", () => {
    for (const [name, arr] of allCollections) {
      expect(arr.length, name).toBeGreaterThan(0);
    }
  });

  it("ids are unique within each collection", () => {
    for (const [name, arr] of allCollections) {
      const ids = arr.map((x) => x.id).filter(Boolean);
      expect(new Set(ids).size, name).toBe(ids.length);
    }
  });
});

describe("MODEL_WISE_BUSINESS_CARDS", () => {
  it("each card has id, icon, title, subtitle, metrics and chart", () => {
    for (const c of MODEL_WISE_BUSINESS_CARDS) {
      expect(c.id).toBeTruthy();
      expect(c.icon).toBeTruthy();
      expect(c.title).toBeTruthy();
      expect(c.subtitle).toBeTruthy();
      expect(c.metrics.length).toBeGreaterThan(0);
      expect(c.chart.title).toBeTruthy();
      expect(c.chart.items.length).toBeGreaterThan(0);
    }
  });

  it("every metric has a label and a value", () => {
    for (const c of MODEL_WISE_BUSINESS_CARDS) {
      for (const m of c.metrics) {
        expect(m.label, c.id).toBeTruthy();
        expect(m.value, c.id).toBeTruthy();
      }
    }
  });

  it("chart colors are valid hex", () => {
    for (const c of MODEL_WISE_BUSINESS_CARDS) {
      for (const i of c.chart.items) expect(i.color, c.id).toMatch(HEX);
    }
  });

  it("chart items have a numeric value or percent in range", () => {
    for (const c of MODEL_WISE_BUSINESS_CARDS) {
      for (const i of c.chart.items) {
        if (i.percent !== undefined) {
          expect(i.percent).toBeGreaterThanOrEqual(0);
          expect(i.percent).toBeLessThanOrEqual(100);
        } else {
          expect(typeof i.value, c.id).toBe("number");
        }
      }
    }
  });

  it("free job posting has rules box", () => {
    const c = byId(MODEL_WISE_BUSINESS_CARDS, "free-job-posting");
    expect(c.rulesBox.items).toHaveLength(4);
  });

  it("paid job posting revenue = 42 jobs x ₹2,999", () => {
    const c = byId(MODEL_WISE_BUSINESS_CARDS, "paid-job-posting");
    expect(num(c.revenue.value)).toBe(42 * 2999);
    expect(c.chart.items.map((i) => i.label)).toEqual(["Aug", "Sep", "Oct", "Nov", "Dec"]);
  });

  it("managed hiring fee revenue = applications x ₹299", () => {
    const c = byId(MODEL_WISE_BUSINESS_CARDS, "managed-hiring");
    expect(metric(c, "Application fee revenue")).toBe(metric(c, "Student applications received") * 299);
  });

  it("career support: active + expired = total enrollment", () => {
    const c = byId(MODEL_WISE_BUSINESS_CARDS, "career-support");
    expect(metric(c, "Active enrollment") + metric(c, "Expired enrollment")).toBe(metric(c, "Total enrollment"));
  });

  it("internship program: active + completed = total enrollment", () => {
    const c = byId(MODEL_WISE_BUSINESS_CARDS, "internship-program");
    expect(metric(c, "Active enrollment") + metric(c, "Completed program")).toBe(metric(c, "Total enrollment"));
  });

  it("corporate launchpad: pending + completed payments = approved", () => {
    const c = byId(MODEL_WISE_BUSINESS_CARDS, "corporate-launchpad");
    expect(
      metric(c, "Payment pending (candidates)") + metric(c, "Payment completed (candidates)")
    ).toBe(metric(c, "Approved candidates"));
  });
});

describe("PLATFORM_OVERVIEW_CARDS", () => {
  it("has 13 cards with id, label, value, subtext", () => {
    expect(PLATFORM_OVERVIEW_CARDS).toHaveLength(13);
    for (const c of PLATFORM_OVERVIEW_CARDS) {
      expect(c.id && c.label && c.value && c.subtext).toBeTruthy();
      expect(TONES).toContain(c.subtextTone);
    }
  });

  it("verified recruiters do not exceed active recruiters", () => {
    expect(num(byId(PLATFORM_OVERVIEW_CARDS, "verified-recruiters").value)).toBeLessThanOrEqual(
      num(byId(PLATFORM_OVERVIEW_CARDS, "total-active-recruiters").value)
    );
  });

  it("active students do not exceed registered students", () => {
    expect(num(byId(PLATFORM_OVERVIEW_CARDS, "active-students").value)).toBeLessThanOrEqual(
      num(byId(PLATFORM_OVERVIEW_CARDS, "total-registered-students").value)
    );
  });
});

describe("revenue data", () => {
  it("KPI cards are well formed and values parse to numbers", () => {
    expect(REVENUE_KPI_CARDS).toHaveLength(4);
    for (const c of REVENUE_KPI_CARDS) expect(Number.isNaN(num(c.value))).toBe(false);
  });

  it("today <= month <= total revenue", () => {
    const v = (id) => num(byId(REVENUE_KPI_CARDS, id).value);
    expect(v("today-revenue")).toBeLessThanOrEqual(v("month-revenue"));
    expect(v("month-revenue")).toBeLessThanOrEqual(v("total-revenue"));
  });

  it("growth series has 6 months and current beats previous", () => {
    expect(REVENUE_GROWTH_SERIES).toHaveLength(6);
    for (const p of REVENUE_GROWTH_SERIES) expect(p.current).toBeGreaterThan(p.previous);
  });

  it("service donut slices add up to 100% with valid colors", () => {
    expect(sum(SERVICE_DONUT_SLICES, (s) => s.percent)).toBe(100);
    for (const s of SERVICE_DONUT_SLICES) expect(s.color).toMatch(HEX);
  });

  it("service revenue breakdown rows parse and shares are percentages", () => {
    for (const r of SERVICE_REVENUE_BREAKDOWN) {
      expect(num(r.revenue)).toBeGreaterThan(0);
      expect(num(r.share)).toBeGreaterThan(0);
      expect(num(r.share)).toBeLessThanOrEqual(100);
    }
  });
});

describe("MANAGED_HIRING_PERIOD_DATA", () => {
  it("has expected period keys", () => {
    expect(Object.keys(MANAGED_HIRING_PERIOD_DATA)).toEqual(["THIS_MONTH", "2026-12", "2026-11", "ALL_TIME"]);
  });

  it.each(Object.keys(MANAGED_HIRING_PERIOD_DATA))("%s: structure", (key) => {
    const p = MANAGED_HIRING_PERIOD_DATA[key];
    expect(p.badge).toBeTruthy();
    expect(p.kpis).toHaveLength(5);
    expect(p.funnel.map((f) => f.label)).toEqual(["Received", "Completed", "Pending", "Selected"]);
  });

  it.each(Object.keys(MANAGED_HIRING_PERIOD_DATA))("%s: completed + pending = received", (key) => {
    const [received, completed, pending] = MANAGED_HIRING_PERIOD_DATA[key].funnel;
    expect(completed.count + pending.count).toBe(received.count);
  });

  it.each(Object.keys(MANAGED_HIRING_PERIOD_DATA))("%s: funnel display matches count and KPIs", (key) => {
    const p = MANAGED_HIRING_PERIOD_DATA[key];
    for (const f of p.funnel) expect(num(f.display)).toBe(f.count);
    const kpi = (id) => num(p.kpis.find((k) => k.id === id).value);
    expect(kpi("mh-apps")).toBe(p.funnel[0].count);
    expect(kpi("mh-done")).toBe(p.funnel[1].count);
    expect(kpi("mh-pend")).toBe(p.funnel[2].count);
  });

  it("THIS_MONTH mirrors the current month (2026-12)", () => {
    const thisMonth = { ...MANAGED_HIRING_PERIOD_DATA.THIS_MONTH, badge: undefined };
    const dec = { ...MANAGED_HIRING_PERIOD_DATA["2026-12"], badge: undefined };
    expect(thisMonth).toEqual(dec);
  });

  it("ALL_TIME is at least any single month", () => {
    const all = MANAGED_HIRING_PERIOD_DATA.ALL_TIME.funnel[0].count;
    expect(all).toBeGreaterThanOrEqual(MANAGED_HIRING_PERIOD_DATA["2026-12"].funnel[0].count);
    expect(all).toBeGreaterThanOrEqual(MANAGED_HIRING_PERIOD_DATA["2026-11"].funnel[0].count);
  });
});

describe("HR_PERFORMANCE_RANKINGS", () => {
  it("ranks are sequential (#1..#n)", () => {
    expect(HR_PERFORMANCE_RANKINGS.map((r) => r.rank)).toEqual(
      HR_PERFORMANCE_RANKINGS.map((_, i) => `#${i + 1}`)
    );
  });

  it("progress is sorted descending", () => {
    const p = HR_PERFORMANCE_RANKINGS.map((r) => r.progress);
    expect(p).toEqual([...p].sort((a, b) => b - a));
  });

  it("progress = monthlyApps / target (rounded)", () => {
    for (const r of HR_PERFORMANCE_RANKINGS) {
      expect(r.progress, r.name).toBe(Math.round((r.monthlyApps / r.target) * 100));
    }
  });

  it("interviewsDone + pending = monthlyApps", () => {
    for (const r of HR_PERFORMANCE_RANKINGS) {
      expect(r.interviewsDone + r.pending, r.name).toBe(r.monthlyApps);
    }
  });
});

describe("INTERVIEW_STATUS_METRICS", () => {
  const get = (label) => INTERVIEW_STATUS_METRICS.find((m) => m.label === label);

  it("completed + pending = applications received", () => {
    expect(get("Interviews completed").value + get("Interviews pending").value).toBe(
      get("Applications received").value
    );
  });

  it("bar percents add up to 100", () => {
    expect(get("Interviews completed").barPercent + get("Interviews pending").barPercent).toBe(100);
  });

  it("joining completed <= selected candidates", () => {
    expect(get("Joining completed").value).toBeLessThanOrEqual(get("Selected candidates").value);
  });

  it("pending count matches the Pending Interviews task", () => {
    const task = PENDING_TASKS_LIST.find((t) => t.title === "Pending Interviews");
    expect(task.count).toBe(get("Interviews pending").value);
  });
});

describe("jobs & internships", () => {
  it("KPI posts add up to active opportunities", () => {
    const v = (id) => num(byId(JOBS_INTERNSHIP_KPI_CARDS, id).value);
    expect(v("full-time-posts") + v("internship-posts")).toBe(v("active-opps-count"));
  });

  it("free + premium = total posts per row", () => {
    for (const r of OPPORTUNITY_STATUS_ROWS) {
      expect(num(r.freePosts) + num(r.premiumPosts), r.type).toBe(num(r.totalPosts));
    }
  });

  it("row totals match the KPI cards", () => {
    expect(num(OPPORTUNITY_STATUS_ROWS[0].totalPosts)).toBe(num(byId(JOBS_INTERNSHIP_KPI_CARDS, "full-time-posts").value));
    expect(num(OPPORTUNITY_STATUS_ROWS[1].totalPosts)).toBe(num(byId(JOBS_INTERNSHIP_KPI_CARDS, "internship-posts").value));
  });

  it("active rows add up to active opportunities KPI", () => {
    expect(sum(OPPORTUNITY_STATUS_ROWS, (r) => num(r.active))).toBe(
      num(byId(JOBS_INTERNSHIP_KPI_CARDS, "active-opps-count").value)
    );
  });
});

describe("live vacancies", () => {
  const v = (id) => num(byId(LIVE_VACANCY_KPI_CARDS, id).value);

  it("fresher + experienced = full-time vacancies", () => {
    expect(v("vac-fresher") + v("vac-experienced")).toBe(v("vac-fulltime"));
  });

  it("work mode distribution = full-time + internship vacancies", () => {
    expect(sum(WORK_MODE_DISTRIBUTION, (w) => num(w.count))).toBe(v("vac-fulltime") + v("vac-internship"));
  });

  it("distribution rows have valid percent and color", () => {
    for (const r of [...VACANCY_TYPE_DISTRIBUTION, ...WORK_MODE_DISTRIBUTION]) {
      expect(r.percent).toBeGreaterThan(0);
      expect(r.percent).toBeLessThanOrEqual(100);
      expect(r.color).toMatch(HEX);
    }
  });

  it("type distribution counts match the KPI cards", () => {
    expect(num(VACANCY_TYPE_DISTRIBUTION[0].count)).toBe(v("vac-fulltime"));
    expect(num(VACANCY_TYPE_DISTRIBUTION[1].count)).toBe(v("vac-internship"));
  });

  it("inventory rows have metric, count and description", () => {
    for (const r of VACANCY_INVENTORY_ROWS) {
      expect(r.metric && r.description).toBeTruthy();
      expect(Number.isNaN(num(r.count))).toBe(false);
    }
  });

  it("added today <= added this month", () => {
    const get = (m) => num(VACANCY_INVENTORY_ROWS.find((r) => r.metric === m).count);
    expect(get("Vacancies Added Today")).toBeLessThanOrEqual(get("Vacancies Added This Month"));
  });
});

describe("candidate activity", () => {
  it("has 4 KPI cards", () => {
    expect(CANDIDATE_ACTIVITY_KPI_CARDS).toHaveLength(4);
  });

  it("preference shares add up to ~100% and match counts", () => {
    const total = sum(CANDIDATE_PREFERENCES_ROWS, (r) => num(r.candidates));
    expect(sum(CANDIDATE_PREFERENCES_ROWS, (r) => num(r.share))).toBeCloseTo(100, 0);
    for (const r of CANDIDATE_PREFERENCES_ROWS) {
      expect(num(r.share)).toBeCloseTo((num(r.candidates) / total) * 100, 0);
    }
  });

  it("free + premium applications = job applications KPI", () => {
    const get = (l) => num(PLATFORM_ACTIVITY_SUMMARY.find((s) => s.label === l).value);
    expect(get("Free Job Applications") + get("Premium Job Applications")).toBe(
      num(byId(CANDIDATE_ACTIVITY_KPI_CARDS, "cand-job-apps").value)
    );
  });

  it("platform activity summary has 6 rows", () => {
    expect(PLATFORM_ACTIVITY_SUMMARY).toHaveLength(6);
  });
});

describe("recruiter analytics", () => {
  it("has 4 KPI cards with numeric values", () => {
    expect(RECRUITER_ANALYTICS_KPI_CARDS).toHaveLength(4);
    for (const c of RECRUITER_ANALYTICS_KPI_CARDS) expect(num(c.value)).toBeGreaterThanOrEqual(0);
  });

  it("verified + under verification + blocked <= total accounts", () => {
    const v = (id) => num(byId(RECRUITER_ANALYTICS_KPI_CARDS, id).value);
    expect(v("verified-rec-acc") + v("under-verification") + v("blocked-accounts")).toBeLessThanOrEqual(
      v("total-rec-acc")
    );
  });

  it("company free + paid posts = total posts, hired <= total", () => {
    for (const c of RECRUITER_PLAN_COMPANIES) {
      expect(c.freePosts + c.paidPosts, c.company).toBe(c.totalPosts);
      expect(c.hired, c.company).toBeLessThanOrEqual(c.totalPosts);
      expect(TONES).toContain(c.status.tone);
    }
  });
});

describe("enquiries", () => {
  it("resolved + pending + converted = total enquiries", () => {
    const v = (id) => num(byId(ENQUIRY_KPI_CARDS, id).value);
    expect(v("pending-enq") + v("resolved-enq") + v("converted-enq")).toBe(v("total-enq"));
  });

  it("source rows total to total enquiries", () => {
    expect(sum(ENQUIRY_SOURCE_ROWS, (r) => r.total)).toBe(num(byId(ENQUIRY_KPI_CARDS, "total-enq").value));
  });

  it("today <= month <= total per source", () => {
    for (const r of ENQUIRY_SOURCE_ROWS) {
      expect(r.today, r.category).toBeLessThanOrEqual(r.month);
      expect(r.month, r.category).toBeLessThanOrEqual(r.total);
    }
  });

  it("college enquiries KPI matches the source row", () => {
    const row = ENQUIRY_SOURCE_ROWS.find((r) => r.category === "College Partnership");
    expect(row.total).toBe(num(byId(COLLEGE_PARTNERSHIP_KPI_CARDS, "college-enq").value));
  });

  it("college pipeline matches KPI cards", () => {
    const stage = (s) => COLLEGE_PIPELINE_ROWS.find((r) => r.stage === s).colleges;
    expect(stage("Partnership Confirmed")).toBe(num(byId(COLLEGE_PARTNERSHIP_KPI_CARDS, "college-confirmed").value));
    expect(stage("Follow-up")).toBe(num(byId(COLLEGE_PARTNERSHIP_KPI_CARDS, "college-followup").value));
  });
});

describe("tasks, activity, health and quick actions", () => {
  it("pending tasks and follow-ups have positive counts and admin paths", () => {
    for (const t of [...PENDING_TASKS_LIST, ...BUSINESS_FOLLOWUP_LIST]) {
      expect(t.title && t.subtitle && t.icon).toBeTruthy();
      expect(t.count).toBeGreaterThan(0);
      expect(t.path).toMatch(/^\/admin\/[a-z-]+$/);
    }
  });

  it("recruiter verification task matches under-verification KPI", () => {
    const task = PENDING_TASKS_LIST.find((t) => t.title === "Recruiter Verification");
    expect(task.count).toBe(num(byId(RECRUITER_ANALYTICS_KPI_CARDS, "under-verification").value));
  });

  it("new enquiries task matches pending enquiries KPI", () => {
    const task = PENDING_TASKS_LIST.find((t) => t.title === "New Enquiries");
    expect(task.count).toBe(num(byId(ENQUIRY_KPI_CARDS, "pending-enq").value));
  });

  it("recent activities have title, meta and a tailwind bg class", () => {
    for (const a of RECENT_ADMIN_ACTIVITIES) {
      expect(a.title && a.meta).toBeTruthy();
      expect(a.dotColor).toMatch(/^bg-[a-z]+-\d{3}$/);
    }
  });

  it("system health rows are badge or text with a value", () => {
    for (const r of SYSTEM_HEALTH_ROWS) {
      expect(["badge", "text"]).toContain(r.type);
      expect(r.value).toBeTruthy();
      if (r.type === "badge") expect(TONES).toContain(r.tone);
    }
  });

  it("quick actions have either a path or scrollToId", () => {
    for (const a of QUICK_ADMIN_ACTIONS) {
      expect(a.title && a.subtitle && a.icon).toBeTruthy();
      expect(Boolean(a.path) !== Boolean(a.scrollToId), a.title).toBe(true);
      if (a.path) expect(a.path).toMatch(/^\/admin\//);
    }
  });
});