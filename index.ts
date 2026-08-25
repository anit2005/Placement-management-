export type Role = "student" | "admin";

export interface Student {
  id: string;
  name: string;
  usn: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  department: string;
  course: string;
  semester: number;
  gradYear: number;
  cgpa: number;
  backlogs: number;
  skills: string[];
  certifications: string[];
  projects: string[];
  internship: string;
  resumeUrl?: string;
  photoUrl?: string;
  profileCompletion: number;
  placementStatus: "Not Started" | "In Progress" | "Placed";
}

export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  industry?: string;
  website?: string;
}

export interface Job {
  id: string;
  companyId: string;
  title: string;
  description: string;
  type: "Full-time" | "Internship" | "Internship + PPO";
  location: string;
  mode: "On-site" | "Hybrid" | "Remote";
  ctc: string;
  minCgpa: number;
  maxBacklogs: number;
  skills: string[];
  courses: string[];
  departments: string[];
  gradYears: number[];
  deadline: string;
  process: string[];
  status: "Open" | "Closed";
}

export type ApplicationStatus =
  | "Applied" | "Under Review" | "Shortlisted" | "Aptitude Test"
  | "Technical Interview" | "HR Interview" | "Selected" | "Rejected";

export interface Application {
  id: string;
  studentId: string;
  jobId: string;
  status: ApplicationStatus;
  appliedOn: string;
  history: ApplicationStatus[];
}

export type InterviewType =
  | "Online" | "Offline" | "Technical" | "HR" | "Aptitude"
  | "Group Discussion" | "Final Interview";

export type InterviewStatus =
  | "Scheduled" | "Completed" | "Rescheduled" | "Cancelled" | "Selected" | "Rejected";

export interface Interview {
  id: string;
  studentId: string;
  jobId: string;
  type: InterviewType;
  date: string;
  time: string;
  interviewer: string;
  location: string;
  round: string;
  status: InterviewStatus;
  notes?: string;
}

export interface Notification {
  id: string;
  studentId: string;
  text: string;
  type: "success" | "warning" | "info";
  read: boolean;
  createdAt: string;
}

export interface EligibilityResult {
  eligible: boolean;
  reasons: { label: string; pass: boolean; detail: string }[];
  matchedSkills: string[];
  skillsMatchPct: number;
  academicMatchPct: number;
  eligibilityMatchPct: number;
  overallMatch: number;
}
