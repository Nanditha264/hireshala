# HireShala Frontend Architecture & Structure Guide

Welcome to the **HireShala Frontend** codebase! This document provides a complete guide for any developer joining the project to understand the structure, routing, state management, and conventions across all portals.

---

## 1. High-Level Directory Overview

```text
Frontend/src/
├── assets/          # Static icons, logos, brand vectors, illustrations
├── components/      # Shared, reusable UI components across all portals
│   ├── Common_ui/   # Buttons, Inputs, Badges, Modals, Loaders, Toasts
│   ├── cards/       # Global Cards (OpportunityCard, etc.)
│   ├── admin/       # Shared Admin UI primitives (KPI cards, EnquiryModule)
│   └── layout/      # Universal Navbars, Footers, and Drawers
├── constants/       # Global app constants, mock data, and dropdown values
├── features/        # Feature-specific modules (e.g. Internships, Jobs filters)
├── hooks/           # Reusable custom React hooks (auth, logout, debouncing)
├── layouts/         # Layout shells with navigation bars and sidebars
│   ├── AdminLayout.jsx
│   ├── CandidateLayout.jsx
│   ├── RecruiterLayout.jsx
│   └── RecruiterManageHiringLayout.jsx
├── pages/           # Portal page views (categorized by role)
│   ├── landing_page/            # 1. Main Public Website
│   ├── Candidate/               # 2. Student / Candidate Portal
│   ├── recruiter/               # 3. Standard Recruiter Portal
│   ├── recruiter-manage-hiring/ # 4. Premium HR Recruiter Portal
│   ├── hrmanagerportal/         # 5. HR Manager Portal
│   ├── admin/                   # 6. Admin & SubAdmin Portal
│   └── auth/                    # 7. Authentication Pages (Login / Signup)
├── routes/          # Portal Route Modules with Role-Based Access Control (RBAC)
├── services/        # Centralized Axios API service layer
├── styles/          # Tailwind CSS v4 definitions and typography themes
└── utils/           # Shared helper functions, date formatters, token storage
```

---

## 2. Portal & Route Architecture

All routing starts at [`src/App.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/App.jsx). Each portal is **dynamically code-split** using `React.lazy()` so the initial page bundle stays under **70 kB**!

### A. Main Public Website (`/`)
- **Route File**: [`src/routes/PublicRoute.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/routes/PublicRoute.jsx)
- **Folder**: `src/pages/landing_page/` & `src/pages/auth/`
- **Key Pages**:
  - Landing / Home: `/`
  - About Us, Contact Us, Privacy Policy, Terms
  - Public Job & Internship Exploration: `/jobs`, `/internships`
  - Auth: `/login`, `/register`, `/recruiter-login`, `/recruiter-register`

### B. Student / Candidate Portal (`/student/*`)
- **Route File**: [`src/routes/StudentPortalRoute.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/routes/StudentPortalRoute.jsx)
- **Folder**: `src/pages/Candidate/`
- **Layout**: `src/layouts/CandidateLayout.jsx`
- **Access**: Candidates (authenticated via `tokenStorage.getCandidateToken()`)
- **Key Routes**:
  - Dashboard: `/student/dashboard`
  - Internship Listings: `/student/opportunities/internships`
  - Job Openings: `/student/opportunities/job-openings`
  - Premium Opportunities: `/student/premium-opportunities`
  - Applications Tracker: `/student/applications`
  - Profile & Settings: `/student/profile`, `/student/settings`
- *Note*: Legacy `/candidate/*` paths automatically redirect to `/student/*`.

### C. Standard Recruiter Portal (`/recruiter/*`)
- **Route File**: [`src/routes/RecruiterRoute.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/routes/RecruiterRoute.jsx)
- **Folder**: `src/pages/recruiter/`
- **Layout**: `src/layouts/RecruiterLayout.jsx`
- **Access**: Allowed roles: `["recruiter", "employer", "company"]`
- **Key Routes**:
  - Dashboard: `/recruiter/dashboard`
  - Post Opportunity: `/recruiter/post-job`, `/recruiter/post-internship`
  - Manage Listings: `/recruiter/jobs`, `/recruiter/internships`
  - Candidate Pipeline: `/recruiter/applications`, `/recruiter/shortlisted`, `/recruiter/selected`
  - Company Profile: `/recruiter/profile`, `/recruiter/info`

### D. Premium HR Recruiter Portal (`/premium-hr-recruiter/*`)
- **Route File**: [`src/routes/PremiumHrRecruiterRoute.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/routes/PremiumHrRecruiterRoute.jsx) (and `RecruiterManageHiringRoute.jsx`)
- **Folder**: `src/pages/recruiter-manage-hiring/`
- **Layout**: `src/layouts/RecruiterManageHiringLayout.jsx`
- **Access**: Recruiter Managed Hiring accounts
- **Key Routes**:
  - Dashboard: `/premium-hr-recruiter/dashboard`
  - Applications & Shortlisted: Dedicated end-to-end recruitment pipelines
- *Note*: Legacy `/recruiter-manage-hiring/*` paths automatically redirect to `/premium-hr-recruiter/*`.

### E. HR Manager Portal (`/hr-manager/*`)
- **Route File**: [`src/routes/HrManagerRoute.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/routes/HrManagerRoute.jsx)
- **Folder**: `src/pages/hrmanagerportal/`
- **Key Routes**:
  - Manager Dashboard: `/hr-manager/` (Allocation, Recruiter Coordination)

### F. Admin & SubAdmin Portal (`/admin/*`)
- **Route File**: [`src/routes/AdminRoute.jsx`](file:///Users/kajalkumari/hireshala-202/HireShala_202/Frontend/src/routes/AdminRoute.jsx)
- **Folder**: `src/pages/admin/`
- **Layout**: `src/layouts/AdminLayout.jsx`
- **Access**: Allowed roles: `["admin", "sub-admin", "super-admin"]`
- **Key Routes**:
  - Dashboard: `/admin/dashboard`
  - Account Management: `/admin/recruiter-accounts`, `/admin/student-accounts`
  - Vacancy & Opportunities: `/admin/total-vacancies`, `/admin/premium-opportunities`
  - Enquiries: `/admin/student-enquiries`, `/admin/recruiter-enquiries`, `/admin/college-tpo-enquiries`, `/admin/managed-hiring-enquiries`
  - System: `/admin/sub-admin-management`, `/admin/settings`, `/admin/payment-management`

---

## 3. Best Practices for Developers

1. **Naming Conventions**:
   - React Components: `PascalCase.jsx` (e.g. `OpportunityCard.jsx`, `RecruiterDashboard.jsx`)
   - Custom Hooks: `camelCase.js` prefixed with `use` (e.g. `useRecruiterNavbar.js`)
   - Route Files: `PascalCaseRoute.jsx` (e.g. `RecruiterRoute.jsx`, `AdminRoute.jsx`)
   - Utility Helpers: `camelCase.js` (e.g. `detailsDataHelper.js`, `exportToCsv.js`)

2. **Deduplication Rule**:
   - If a utility or card is needed across multiple portals (e.g. Recruiter and Premium HR), place it in `src/components/` or export it from the primary module (`src/pages/recruiter/...`) and re-export it. Do not duplicate logic or code files.

3. **Performance & Code Splitting**:
   - Always load page components with `React.lazy()` in your route files.
   - Avoid heavy synchronous operations inside component renders; use `useMemo` and `useCallback` for calculated values and callbacks.
   - In async effects, always use unmount cancellation guards (`let isMounted = true; ... return () => { isMounted = false; }`).

4. **Testing & Build Verification**:
   - Run tests: `npm test` or `npx vitest run`
   - Run linter: `npx eslint src/`
   - Verify production build: `npm run build`

