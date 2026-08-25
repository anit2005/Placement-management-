# PlaceWise — Smart Placement Management System

A production-style College Placement Management platform: student profiles, job listings,
a smart eligibility engine, interview scheduling, and role-based dashboards for students
and placement officers.

This repo contains the **full application architecture** (Firebase-backed, React + TypeScript).
A fully working **interactive demo** of every module (using realistic in-memory demo data,
no backend required) is provided as `placement-system.jsx` alongside this project —
open that file directly to try the whole product in one click. This folder is the
scaffold you build the real, persisted, multi-user version on top of.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS + shadcn/ui + Lucide Icons
- Recharts (analytics)
- React Router v6
- Firebase Auth, Cloud Firestore, Firebase Storage

## Folder Structure
```
src/
├── components/     # Reusable UI: JobCard, StatCard, EligibilityGauge, Modal, Toast...
├── pages/          # Route-level screens: Landing, Login, StudentDashboard, AdminDashboard...
├── layouts/         # Sidebar/TopBar shell for Student and Admin sections
├── hooks/           # useAuth, useJobs, useApplications, useEligibility
├── services/        # eligibilityService.ts, applicationService.ts, interviewService.ts
├── firebase/         # config.ts, collections.ts, converters.ts
├── utils/            # date, formatting, validation helpers
├── types/            # TypeScript interfaces (Student, Job, Application, Interview...)
├── data/             # seed.ts — demo/seed data matching Firestore schema
├── context/          # AuthContext, ToastContext
└── App.tsx
```

## Firestore Data Model
```
users/{uid}                 -> { role: 'student' | 'admin', email, displayName }
students/{studentId}        -> full student profile (see types/index.ts)
companies/{companyId}       -> { name, logoUrl, industry, website }
jobs/{jobId}                -> { companyId (ref), title, description, ctc, minCgpa,
                                  maxBacklogs, skills[], courses[], departments[],
                                  gradYears[], deadline, process[], status }
applications/{appId}        -> { studentId (ref), jobId (ref), status, appliedOn, history[] }
interviews/{interviewId}    -> { studentId (ref), jobId (ref), type, date, time,
                                  interviewer, location, round, status, notes }
notifications/{notifId}     -> { studentId (ref), text, type, read, createdAt }
placementStats/{year}       -> { totalStudents, placed, avgCtc, highestCtc, deptWise }
```
Relationships use **document references** (`studentId`, `jobId`, `companyId`), never
nested/duplicated documents — each collection stays independently queryable and
Firestore security rules can be scoped per-collection.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure Firebase
cp .env.example .env
# then fill in your Firebase project keys in .env

# 3. Seed demo data (writes STUDENTS/JOBS/COMPANIES/etc. from src/data/seed.ts into Firestore)
npm run seed

# 4. Run the dev server
npm run dev

# 5. Build for production
npm run build && npm run preview
```

## Demo Mode (no Firebase project needed)
If `.env` is left empty, the app automatically falls back to the in-memory demo data
in `src/data/seed.ts` and disables Firebase writes — perfect for a classroom
demonstration. This mirrors exactly what `placement-system.jsx` shows.

### Demo accounts
| Role | Email | Password |
|---|---|---|
| Student | ananya.rao@college.edu | demo1234 |
| Placement Officer | admin@placewise.edu | demo1234 |

## Core Modules
1. **Student Registration** — profile CRUD, resume/photo upload to Firebase Storage, completion %.
2. **Job & Placement Management** — company/job CRUD, search + multi-filter listing.
3. **Smart Eligibility Checker** — `src/services/eligibilityService.ts` compares student vs
   job criteria (CGPA, backlogs, course, department, grad year, skills) and returns a
   weighted match score + reasoned pass/fail breakdown. Pure function, unit-testable.
4. **Interview Scheduling** — admin scheduling form, student calendar view, countdown + status.
5. **Dashboards** — Student (funnel, timeline, recommendations) and Admin (dept/company
   charts, trends, activity feed) built with Recharts.

## Scripts
```bash
npm run dev       # start Vite dev server
npm run build      # production build
npm run seed       # push demo data to Firestore
npm run lint        # eslint + typecheck
```
