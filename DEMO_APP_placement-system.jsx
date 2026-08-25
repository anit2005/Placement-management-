import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  GraduationCap, Building2, Briefcase, CalendarClock, LayoutDashboard, Search,
  Filter, MapPin, IndianRupee, BadgeCheck, XCircle, CheckCircle2, AlertTriangle,
  Bell, User, LogOut, Menu, X, ChevronRight, ChevronDown, Sparkles, TrendingUp,
  Users, FileCheck2, Clock, ArrowRight, Star, Award, Upload, Edit3, Plus,
  Video, MapPinned, PhoneCall, Trash2, Download, Filter as FilterIcon,
  BarChart3, PieChart as PieIcon, Activity, Building, Mail, Phone, Cake,
  BookOpen, Layers, ShieldCheck, Zap, Target, ListChecks, CalendarDays,
  ChevronLeft, Home, Settings
} from "lucide-react";
import {
  RadialBarChart, RadialBar, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend
} from "recharts";

/* ============================================================
   DESIGN TOKENS
   ============================================================ */
const COLORS = {
  primary: "#4338CA",   // indigo-700
  primaryLight: "#6366F1",
  accent: "#7C3AED",    // purple-600
  cyan: "#0891B2",
  success: "#059669",
  warning: "#D97706",
  danger: "#DC2626",
  info: "#2563EB",
};
const DEPT_COLORS = ["#4338CA", "#7C3AED", "#0891B2", "#059669", "#D97706"];

/* ============================================================
   SEED / DEMO DATA
   ============================================================ */
const COMPANIES = [
  { id: "tcs", name: "Tata Consultancy Services", short: "TCS", color: "#0B3D91" },
  { id: "infosys", name: "Infosys", short: "INFY", color: "#007CC3" },
  { id: "wipro", name: "Wipro", short: "WIP", color: "#341473" },
  { id: "accenture", name: "Accenture", short: "ACN", color: "#A100FF" },
  { id: "cognizant", name: "Cognizant", short: "CTS", color: "#1A2B49" },
  { id: "deloitte", name: "Deloitte", short: "DEL", color: "#86BC25" },
  { id: "capgemini", name: "Capgemini", short: "CAP", color: "#0070AD" },
  { id: "ibm", name: "IBM", short: "IBM", color: "#054ADA" },
  { id: "techm", name: "Tech Mahindra", short: "TechM", color: "#E31E24" },
  { id: "hcl", name: "HCLTech", short: "HCL", color: "#0057A8" },
];
const cmp = (id) => COMPANIES.find((c) => c.id === id);

const DEPARTMENTS = ["BCA", "BBA", "B.Com", "MCA"];
const COURSES = ["BCA", "BBA", "B.Com", "MCA"];

const STUDENTS = [
  { id: "s1", name: "Ananya Rao", usn: "1BC21CA001", email: "ananya.rao@college.edu", phone: "9876543210", dob: "2003-04-12", gender: "Female", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 8.9, backlogs: 0, skills: ["JavaScript", "React", "Node.js", "SQL", "Python"], certifications: ["AWS Cloud Practitioner", "Meta Front-End Developer"], projects: ["Placement Portal (React + Firebase)", "E-commerce Analytics Dashboard"], internship: "Frontend Intern @ Zoho (3 months)", resume: "ananya_rao_resume.pdf", photo: "AR", profileCompletion: 96, placementStatus: "In Progress" },
  { id: "s2", name: "Rohit Sharma", usn: "1BC21CA002", email: "rohit.sharma@college.edu", phone: "9876543211", dob: "2003-01-22", gender: "Male", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 7.4, backlogs: 1, skills: ["Java", "Spring Boot", "MySQL"], certifications: ["Oracle Java Certified"], projects: ["Library Management System"], internship: "", resume: "rohit_sharma_resume.pdf", photo: "RS", profileCompletion: 78, placementStatus: "In Progress" },
  { id: "s3", name: "Priya Menon", usn: "1BC21CA003", email: "priya.menon@college.edu", phone: "9876543212", dob: "2003-07-03", gender: "Female", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 9.3, backlogs: 0, skills: ["Python", "Machine Learning", "Pandas", "SQL", "TensorFlow"], certifications: ["Google Data Analytics", "IBM Data Science"], projects: ["Student Performance Predictor (ML)", "Chatbot using NLP"], internship: "Data Science Intern @ Mu Sigma (2 months)", resume: "priya_menon_resume.pdf", photo: "PM", profileCompletion: 100, placementStatus: "Placed" },
  { id: "s4", name: "Karthik Iyer", usn: "1BC21CA004", email: "karthik.iyer@college.edu", phone: "9876543213", dob: "2003-11-18", gender: "Male", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 6.8, backlogs: 2, skills: ["HTML", "CSS", "JavaScript"], certifications: [], projects: ["Personal Portfolio Website"], internship: "", resume: "", photo: "KI", profileCompletion: 55, placementStatus: "Not Started" },
  { id: "s5", name: "Sneha Reddy", usn: "1BC21CA005", email: "sneha.reddy@college.edu", phone: "9876543214", dob: "2003-05-29", gender: "Female", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 8.2, backlogs: 0, skills: ["React", "TypeScript", "Node.js", "MongoDB", "AWS"], certifications: ["AWS Solutions Architect Associate"], projects: ["Placement Management System", "Food Delivery App Clone"], internship: "Full-Stack Intern @ Freshworks (3 months)", resume: "sneha_reddy_resume.pdf", photo: "SR", profileCompletion: 92, placementStatus: "In Progress" },
  { id: "s6", name: "Arjun Verma", usn: "1BC21CA006", email: "arjun.verma@college.edu", phone: "9876543215", dob: "2003-02-14", gender: "Male", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 7.9, backlogs: 0, skills: ["Java", "Android", "Kotlin", "Firebase"], certifications: ["Android Developer Nanodegree"], projects: ["Expense Tracker Android App"], internship: "", resume: "arjun_verma_resume.pdf", photo: "AV", profileCompletion: 84, placementStatus: "In Progress" },
  { id: "s7", name: "Divya Nair", usn: "1BC21CA007", email: "divya.nair@college.edu", phone: "9876543216", dob: "2003-09-09", gender: "Female", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 8.6, backlogs: 0, skills: ["Python", "Django", "SQL", "REST APIs"], certifications: ["HackerRank Python (Gold)"], projects: ["Hospital Management System"], internship: "Backend Intern @ Razorpay (2 months)", resume: "divya_nair_resume.pdf", photo: "DN", profileCompletion: 90, placementStatus: "In Progress" },
  { id: "s8", name: "Vikram Singh", usn: "1BC21CA008", email: "vikram.singh@college.edu", phone: "9876543217", dob: "2003-03-27", gender: "Male", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 6.2, backlogs: 3, skills: ["C", "C++", "DSA"], certifications: [], projects: ["Snake Game in C"], internship: "", resume: "", photo: "VS", profileCompletion: 48, placementStatus: "Not Started" },
  { id: "s9", name: "Meera Pillai", usn: "1BC21CA009", email: "meera.pillai@college.edu", phone: "9876543218", dob: "2003-06-15", gender: "Female", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 9.0, backlogs: 0, skills: ["React", "JavaScript", "SQL", "Node.js", "Python", "AWS"], certifications: ["AWS Cloud Practitioner", "Meta Front-End Developer"], projects: ["Smart Placement Platform", "Weather Analytics Dashboard"], internship: "SDE Intern @ Swiggy (4 months)", resume: "meera_pillai_resume.pdf", photo: "MP", profileCompletion: 100, placementStatus: "In Progress" },
  { id: "s10", name: "Aditya Kulkarni", usn: "1BC21CA010", email: "aditya.kulkarni@college.edu", phone: "9876543219", dob: "2003-08-08", gender: "Male", department: "BCA", course: "BCA", semester: 6, gradYear: 2026, cgpa: 7.6, backlogs: 1, skills: ["Java", "SQL", "Spring Boot", "Git"], certifications: ["Oracle Java Certified"], projects: ["Online Voting System"], internship: "", resume: "aditya_kulkarni_resume.pdf", photo: "AK", profileCompletion: 82, placementStatus: "In Progress" },
];

const JOBS = [
  { id: "j1", companyId: "tcs", title: "Assistant System Engineer", type: "Full-time", location: "Bengaluru", mode: "Hybrid", ctc: "3.6 LPA", minCgpa: 6.0, maxBacklogs: 1, skills: ["Java", "SQL", "Communication"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-15", process: ["Aptitude Test", "Technical Interview", "HR Interview"], status: "Open", description: "TCS is hiring Assistant System Engineers for its Ninja pool, focused on application development, testing and support across enterprise projects." },
  { id: "j2", companyId: "infosys", title: "Systems Engineer", type: "Full-time", location: "Mysuru / Pune", mode: "On-site", ctc: "4.0 LPA", minCgpa: 6.5, maxBacklogs: 0, skills: ["Java", "Python", "SQL", "Problem Solving"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-20", process: ["Online Assessment", "Technical Interview", "HR Interview"], status: "Open", description: "Infosys Systems Engineer role involves building and maintaining software solutions for global clients, with training at the Mysuru campus." },
  { id: "j3", companyId: "wipro", title: "Project Engineer", type: "Full-time", location: "Bengaluru", mode: "On-site", ctc: "3.5 LPA", minCgpa: 6.0, maxBacklogs: 2, skills: ["Java", "SQL"], courses: ["BCA", "BBA", "MCA"], departments: ["BCA", "BBA", "MCA"], gradYears: [2026], deadline: "2026-09-10", process: ["Aptitude Test", "Technical Interview"], status: "Open", description: "Wipro is hiring Project Engineers for its ELITE NLTH program across enterprise application development and support." },
  { id: "j4", companyId: "accenture", title: "Associate Software Engineer", type: "Full-time", location: "Bengaluru", mode: "Hybrid", ctc: "4.5 LPA", minCgpa: 7.0, maxBacklogs: 0, skills: ["JavaScript", "React", "SQL", "Communication"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-25", process: ["Cognitive Assessment", "Technical Interview", "HR Interview"], status: "Open", description: "Accenture Associate Software Engineers work on client digital transformation projects using modern web technologies." },
  { id: "j5", companyId: "cognizant", title: "Programmer Analyst Trainee", type: "Full-time", location: "Chennai", mode: "On-site", ctc: "4.0 LPA", minCgpa: 6.5, maxBacklogs: 1, skills: ["Java", "SQL", "Problem Solving"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-18", process: ["Aptitude Test", "Technical Interview", "HR Interview"], status: "Open", description: "Cognizant GenC program hires Programmer Analyst Trainees for application development and IT services roles." },
  { id: "j6", companyId: "deloitte", title: "Analyst - Technology", type: "Full-time", location: "Bengaluru / Hyderabad", mode: "Hybrid", ctc: "6.5 LPA", minCgpa: 7.5, maxBacklogs: 0, skills: ["SQL", "Python", "Excel", "Communication"], courses: ["BCA", "BBA", "MCA"], departments: ["BCA", "BBA", "MCA"], gradYears: [2026], deadline: "2026-10-01", process: ["Online Test", "Group Discussion", "Technical Interview", "HR Interview"], status: "Open", description: "Deloitte Technology Analysts support consulting engagements with data analysis, automation, and reporting solutions." },
  { id: "j7", companyId: "capgemini", title: "Software Engineer Trainee", type: "Full-time", location: "Bengaluru", mode: "On-site", ctc: "4.25 LPA", minCgpa: 6.0, maxBacklogs: 2, skills: ["Java", "SQL"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-12", process: ["Aptitude Test", "Technical Interview"], status: "Open", description: "Capgemini hires Software Engineer Trainees for its global delivery centers, working across full-stack enterprise applications." },
  { id: "j8", companyId: "ibm", title: "Application Developer", type: "Full-time", location: "Bengaluru", mode: "Hybrid", ctc: "5.5 LPA", minCgpa: 7.0, maxBacklogs: 0, skills: ["Python", "React", "Cloud (AWS/Azure)", "SQL"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-28", process: ["Online Assessment", "Technical Interview", "Managerial Round"], status: "Open", description: "IBM Application Developers build cloud-native applications and work closely with enterprise clients on digital solutions." },
  { id: "j9", companyId: "techm", title: "Graduate Engineer Trainee", type: "Full-time", location: "Pune", mode: "On-site", ctc: "3.8 LPA", minCgpa: 6.0, maxBacklogs: 1, skills: ["Java", "Networking Basics", "SQL"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-14", process: ["Aptitude Test", "Technical Interview", "HR Interview"], status: "Open", description: "Tech Mahindra GET program offers roles across telecom, network and enterprise software projects." },
  { id: "j10", companyId: "hcl", title: "Trainee Software Engineer", type: "Full-time", location: "Noida / Bengaluru", mode: "On-site", ctc: "3.5 LPA", minCgpa: 5.5, maxBacklogs: 3, skills: ["Java", "SQL"], courses: ["BCA", "BBA", "MCA"], departments: ["BCA", "BBA", "MCA"], gradYears: [2026], deadline: "2026-09-08", process: ["Aptitude Test", "Technical Interview"], status: "Open", description: "HCLTech TechBee / trainee program for fresh graduates with training-then-deploy model across IT services." },
  { id: "j11", companyId: "infosys", title: "Data Analyst - Specialist Programmer", type: "Full-time", location: "Bengaluru", mode: "Hybrid", ctc: "6.0 LPA", minCgpa: 7.5, maxBacklogs: 0, skills: ["Python", "SQL", "Machine Learning", "Pandas"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-10-05", process: ["Coding Test", "Technical Interview", "HR Interview"], status: "Open", description: "Infosys Specialist Programmer role for candidates with strong data analytics and machine learning fundamentals." },
  { id: "j12", companyId: "accenture", title: "Frontend Developer", type: "Full-time", location: "Bengaluru", mode: "Remote", ctc: "5.0 LPA", minCgpa: 7.0, maxBacklogs: 0, skills: ["React", "JavaScript", "TypeScript", "CSS"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-30", process: ["Coding Test", "Technical Interview", "HR Interview"], status: "Open", description: "Accenture is hiring Frontend Developers to build modern, accessible web interfaces for enterprise clients." },
  { id: "j13", companyId: "wipro", title: "Cloud Support Associate", type: "Full-time", location: "Bengaluru", mode: "Hybrid", ctc: "4.2 LPA", minCgpa: 6.5, maxBacklogs: 1, skills: ["AWS", "Linux Basics", "SQL"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-09-22", process: ["Aptitude Test", "Technical Interview"], status: "Open", description: "Wipro Cloud Support Associates manage and monitor client cloud infrastructure and resolve operational issues." },
  { id: "j14", companyId: "deloitte", title: "Business Technology Analyst", type: "Internship + PPO", location: "Hyderabad", mode: "On-site", ctc: "7.0 LPA (post-PPO)", minCgpa: 8.0, maxBacklogs: 0, skills: ["Excel", "SQL", "Communication", "Python"], courses: ["BBA", "BCA"], departments: ["BBA", "BCA"], gradYears: [2026], deadline: "2026-10-10", process: ["Online Test", "Case Study", "Interview"], status: "Open", description: "Deloitte's internship-to-PPO track for high-CGPA candidates interested in consulting-technology hybrid roles." },
  { id: "j15", companyId: "ibm", title: "Junior Data Scientist", type: "Full-time", location: "Bengaluru", mode: "Hybrid", ctc: "8.5 LPA", minCgpa: 8.5, maxBacklogs: 0, skills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Statistics"], courses: ["BCA", "MCA"], departments: ["BCA", "MCA"], gradYears: [2026], deadline: "2026-10-15", process: ["Online Assessment", "Technical Interview x2", "HR Interview"], status: "Open", description: "IBM Junior Data Scientist role for high-performing candidates with strong ML fundamentals and project experience — highest package on offer this season." },
];

const seedApplications = [
  { id: "a1", studentId: "s1", jobId: "j4", status: "Shortlisted", appliedOn: "2026-08-05", history: ["Applied", "Under Review", "Shortlisted"] },
  { id: "a2", studentId: "s1", jobId: "j1", status: "Applied", appliedOn: "2026-08-10", history: ["Applied"] },
  { id: "a3", studentId: "s3", jobId: "j15", status: "Selected", appliedOn: "2026-07-20", history: ["Applied", "Under Review", "Shortlisted", "Aptitude Test", "Technical Interview", "HR Interview", "Selected"] },
  { id: "a4", studentId: "s5", jobId: "j12", status: "Technical Interview", appliedOn: "2026-08-02", history: ["Applied", "Under Review", "Shortlisted", "Aptitude Test", "Technical Interview"] },
  { id: "a5", studentId: "s9", jobId: "j8", status: "Shortlisted", appliedOn: "2026-08-08", history: ["Applied", "Under Review", "Shortlisted"] },
  { id: "a6", studentId: "s7", jobId: "j2", status: "Under Review", appliedOn: "2026-08-14", history: ["Applied", "Under Review"] },
  { id: "a7", studentId: "s6", jobId: "j9", status: "HR Interview", appliedOn: "2026-07-30", history: ["Applied", "Under Review", "Shortlisted", "Aptitude Test", "Technical Interview", "HR Interview"] },
  { id: "a8", studentId: "s10", jobId: "j7", status: "Rejected", appliedOn: "2026-07-25", history: ["Applied", "Under Review", "Rejected"] },
];

const seedInterviews = [
  { id: "i1", studentId: "s1", jobId: "j4", type: "Technical", date: "2026-08-28", time: "10:00 AM", interviewer: "Ramesh Iyer (Accenture)", location: "Google Meet", round: "Round 1", status: "Scheduled", notes: "Bring laptop, be ready for a live coding round." },
  { id: "i2", studentId: "s9", jobId: "j8", type: "Aptitude", date: "2026-08-27", time: "9:30 AM", interviewer: "IBM Assessment Team", location: "Online Portal", round: "Round 1", status: "Scheduled", notes: "60-minute online assessment." },
  { id: "i3", studentId: "s5", jobId: "j12", type: "Technical", date: "2026-08-26", time: "2:00 PM", interviewer: "Neha Kapoor (Accenture)", location: "Zoom", round: "Round 2", status: "Scheduled", notes: "Focus on React & system design basics." },
  { id: "i4", studentId: "s6", jobId: "j9", type: "HR", date: "2026-08-29", time: "11:30 AM", interviewer: "Placement Cell Office", location: "Seminar Hall B", round: "Final Round", status: "Scheduled", notes: "Formal attire required." },
  { id: "i5", studentId: "s3", jobId: "j15", type: "Final Interview", date: "2026-08-10", time: "3:00 PM", interviewer: "IBM Panel", location: "IBM Bengaluru Office", round: "Final Round", status: "Selected", notes: "Offer letter released." },
];

const seedNotifications = [
  { id: "n1", studentId: "s1", text: "Your application for Associate Software Engineer at Accenture has been shortlisted.", time: "2h ago", read: false, type: "success" },
  { id: "n2", studentId: "s1", text: "Your interview with Accenture is scheduled for Aug 28 at 10:00 AM.", time: "3h ago", read: false, type: "info" },
  { id: "n3", studentId: "s1", text: "New job opportunity matching your profile: Junior Data Scientist at IBM.", time: "1d ago", read: true, type: "info" },
  { id: "n4", studentId: "s1", text: "Your profile is 96% complete — add one more certification to reach 100%.", time: "2d ago", read: true, type: "warning" },
];

/* ============================================================
   UTILITIES
   ============================================================ */
const uid = (p) => `${p}_${Math.random().toString(36).slice(2, 9)}`;
const daysUntil = (dateStr) => {
  const d = new Date(dateStr + "T00:00:00");
  const now = new Date("2026-08-25T00:00:00");
  return Math.ceil((d - now) / (1000 * 60 * 60 * 24));
};
const cn = (...a) => a.filter(Boolean).join(" ");

function computeEligibility(student, job) {
  const cgpaPass = student.cgpa >= job.minCgpa;
  const backlogPass = student.backlogs <= job.maxBacklogs;
  const coursePass = job.courses.includes(student.course);
  const deptPass = job.departments.includes(student.department);
  const yearPass = job.gradYears.includes(student.gradYear);
  const matchedSkills = job.skills.filter((sk) =>
    student.skills.some((s) => s.toLowerCase() === sk.toLowerCase())
  );
  const skillsMatchPct = Math.round((matchedSkills.length / job.skills.length) * 100);

  const hardChecks = [cgpaPass, backlogPass, coursePass, deptPass, yearPass];
  const academicMatchPct = Math.round((hardChecks.filter(Boolean).length / hardChecks.length) * 100);
  const eligible = cgpaPass && backlogPass && coursePass && deptPass && yearPass;
  const eligibilityMatchPct = eligible ? 100 : Math.round((hardChecks.filter(Boolean).length / hardChecks.length) * 100);

  const overallMatch = Math.round(academicMatchPct * 0.5 + skillsMatchPct * 0.35 + eligibilityMatchPct * 0.15);

  const reasons = [
    { label: "CGPA Requirement", pass: cgpaPass, detail: `Required ${job.minCgpa}+, you have ${student.cgpa}` },
    { label: "Backlog Requirement", pass: backlogPass, detail: `Max ${job.maxBacklogs} allowed, you have ${student.backlogs}` },
    { label: "Course Requirement", pass: coursePass, detail: `${job.courses.join(", ")} eligible — you're in ${student.course}` },
    { label: "Department Requirement", pass: deptPass, detail: `${job.departments.join(", ")} eligible — you're in ${student.department}` },
    { label: "Graduation Year", pass: yearPass, detail: `${job.gradYears.join(", ")} required — you graduate ${student.gradYear}` },
  ];

  return { eligible, reasons, matchedSkills, skillsMatchPct, academicMatchPct, eligibilityMatchPct, overallMatch };
}

const STATUS_FLOW = ["Applied", "Under Review", "Shortlisted", "Aptitude Test", "Technical Interview", "HR Interview", "Selected"];

/* ============================================================
   SMALL UI PRIMITIVES
   ============================================================ */
const Badge = ({ children, tone = "neutral", className = "" }) => {
  const tones = {
    neutral: "bg-slate-100 text-slate-700",
    success: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    warning: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    danger: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
    info: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
    purple: "bg-violet-50 text-violet-700 ring-1 ring-violet-200",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
};

const CompanyLogo = ({ companyId, size = 44 }) => {
  const c = cmp(companyId);
  return (
    <div
      className="flex items-center justify-center rounded-xl font-bold text-white shrink-0 shadow-sm"
      style={{ width: size, height: size, background: `linear-gradient(135deg, ${c.color}, ${c.color}CC)`, fontSize: size * 0.32 }}
    >
      {c.short.slice(0, 3)}
    </div>
  );
};

const ProgressBar = ({ value, tone = "primary", className = "" }) => {
  const toneMap = { primary: "bg-indigo-600", success: "bg-emerald-500", warning: "bg-amber-500", danger: "bg-rose-500", cyan: "bg-cyan-600" };
  return (
    <div className={cn("h-2 w-full rounded-full bg-slate-100 overflow-hidden", className)}>
      <div className={cn("h-full rounded-full transition-all duration-700 ease-out", toneMap[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, tone = "indigo", trend }) => {
  const toneMap = {
    indigo: "from-indigo-500 to-indigo-700",
    purple: "from-violet-500 to-violet-700",
    cyan: "from-cyan-500 to-cyan-700",
    emerald: "from-emerald-500 to-emerald-700",
    amber: "from-amber-500 to-amber-700",
  };
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm", toneMap[tone])}>
          <Icon size={20} />
        </div>
        {trend && <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5"><TrendingUp size={12} />{trend}</span>}
      </div>
      <div className="mt-4 text-2xl font-bold text-slate-900 tabular-nums">{value}</div>
      <div className="text-sm text-slate-500 mt-0.5">{label}</div>
    </div>
  );
};

const Modal = ({ open, onClose, children, wide }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-[fadeIn_.15s_ease]" onClick={onClose}>
      <div
        className={cn("w-full rounded-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto animate-[popIn_.18s_ease]", wide ? "max-w-2xl" : "max-w-md")}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes popIn{from{opacity:0;transform:scale(.96) translateY(6px)}to{opacity:1;transform:scale(1) translateY(0)}}`}</style>
    </div>
  );
};

const EmptyState = ({ icon: Icon, title, subtitle, cta }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl bg-white ring-1 ring-slate-100 py-16 px-6 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500 mb-4">
      <Icon size={26} />
    </div>
    <div className="text-slate-800 font-semibold">{title}</div>
    <div className="text-slate-500 text-sm mt-1 max-w-sm">{subtitle}</div>
    {cta}
  </div>
);

const Toast = ({ toasts }) => (
  <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-xs w-full">
    {toasts.map((t) => (
      <div key={t.id} className={cn(
        "flex items-center gap-2 rounded-xl px-4 py-3 shadow-lg text-sm font-medium text-white animate-[slideIn_.2s_ease]",
        t.tone === "error" ? "bg-rose-600" : t.tone === "warning" ? "bg-amber-600" : "bg-slate-900"
      )}>
        {t.tone === "error" ? <XCircle size={16} /> : <CheckCircle2 size={16} />}
        {t.message}
      </div>
    ))}
    <style>{`@keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}`}</style>
  </div>
);

/* ============================================================
   RADIAL MATCH GAUGE
   ============================================================ */
const MatchGauge = ({ value, size = 130, label = "Job Match" }) => {
  const data = [{ name: "match", value, fill: value >= 70 ? COLORS.success : value >= 40 ? COLORS.warning : COLORS.danger }];
  return (
    <div className="relative flex flex-col items-center" style={{ width: size }}>
      <RadialBarChart width={size} height={size} innerRadius="70%" outerRadius="100%" data={data} startAngle={90} endAngle={-270}>
        <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "#F1F5F9" }} />
      </RadialBarChart>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold text-slate-800">{value}%</div>
        <div className="text-[11px] text-slate-500 -mt-0.5">{label}</div>
      </div>
    </div>
  );
};

/* ============================================================
   APP ROOT
   ============================================================ */
export default function App() {
  const [students] = useState(STUDENTS);
  const [jobs, setJobs] = useState(JOBS);
  const [applications, setApplications] = useState(seedApplications);
  const [interviews, setInterviews] = useState(seedInterviews);
  const [notifications, setNotifications] = useState(seedNotifications);
  const [activities, setActivities] = useState([
    { id: uid("act"), text: "Priya Menon was selected by IBM for Junior Data Scientist.", time: "2d ago", type: "success" },
    { id: uid("act"), text: "New job posted: Junior Data Scientist at IBM.", time: "3d ago", type: "info" },
    { id: uid("act"), text: "Interview scheduled: Sneha Reddy — Accenture Technical Round.", time: "3d ago", type: "info" },
  ]);

  const [auth, setAuth] = useState(null); // { role: 'student'|'admin', studentId? }
  const [view, setView] = useState("landing");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const pushToast = useCallback((message, tone = "success") => {
    const id = uid("toast");
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const currentStudent = useMemo(() => (auth?.role === "student" ? students.find((s) => s.id === auth.studentId) : null), [auth, students]);

  const login = (role) => {
    if (role === "student") setAuth({ role: "student", studentId: "s1" });
    else setAuth({ role: "admin" });
    setView(role === "student" ? "student-dashboard" : "admin-dashboard");
    pushToast(`Welcome back! Logged in as ${role === "student" ? "Ananya Rao (Student Demo)" : "Placement Officer (Admin Demo)"}`);
  };
  const logout = () => { setAuth(null); setView("landing"); };

  const goto = (v) => { setView(v); setMobileNavOpen(false); };

  const applyToJob = (studentId, jobId) => {
    const exists = applications.find((a) => a.studentId === studentId && a.jobId === jobId);
    if (exists) { pushToast("Application already submitted.", "warning"); return false; }
    const newApp = { id: uid("a"), studentId, jobId, status: "Applied", appliedOn: "2026-08-25", history: ["Applied"] };
    setApplications((a) => [newApp, ...a]);
    const job = jobs.find((j) => j.id === jobId);
    setActivities((a) => [{ id: uid("act"), text: `${students.find(s=>s.id===studentId)?.name} applied to ${job.title} at ${cmp(job.companyId).name}.`, time: "just now", type: "info" }, ...a]);
    pushToast("Application submitted successfully.");
    return true;
  };

  const updateApplicationStatus = (appId, status) => {
    setApplications((apps) => apps.map((a) => a.id === appId ? { ...a, status, history: a.history.includes(status) ? a.history : [...a.history, status] } : a));
    pushToast(`Application status updated to "${status}".`);
  };

  const scheduleInterview = (interview) => {
    setInterviews((iv) => [{ ...interview, id: uid("i") }, ...iv]);
    pushToast("Interview scheduled successfully.");
    setActivities((a) => [{ id: uid("act"), text: `Interview scheduled: ${students.find(s=>s.id===interview.studentId)?.name} — ${cmp(jobs.find(j=>j.id===interview.jobId)?.companyId).name}.`, time: "just now", type: "info" }, ...a]);
  };

  const addJob = (job) => { setJobs((j) => [{ ...job, id: uid("j"), status: "Open" }, ...j]); pushToast("Job added successfully."); };
  const deleteJob = (id) => { setJobs((j) => j.filter((x) => x.id !== id)); pushToast("Job removed.", "warning"); };

  if (!auth) {
    return <PublicSite view={view} setView={setView} onLogin={login} jobs={jobs} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <div className="flex">
        <Sidebar role={auth.role} view={view} goto={goto} logout={logout} mobileOpen={mobileNavOpen} setMobileOpen={setMobileNavOpen} student={currentStudent} />
        <div className="flex-1 min-w-0">
          <TopBar role={auth.role} student={currentStudent} setMobileOpen={setMobileNavOpen} notifications={notifications.filter(n=>!currentStudent || n.studentId===currentStudent.id)} goto={goto} />
          <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            {auth.role === "student" ? (
              <StudentApp
                view={view} goto={goto} student={currentStudent} jobs={jobs} applications={applications}
                interviews={interviews} notifications={notifications} applyToJob={applyToJob} pushToast={pushToast}
              />
            ) : (
              <AdminApp
                view={view} goto={goto} students={students} jobs={jobs} applications={applications} interviews={interviews}
                activities={activities} addJob={addJob} deleteJob={deleteJob} updateApplicationStatus={updateApplicationStatus}
                scheduleInterview={scheduleInterview} pushToast={pushToast}
              />
            )}
          </main>
        </div>
      </div>
      <Toast toasts={toasts} />
    </div>
  );
}

/* ============================================================
   PUBLIC SITE (Landing + Login)
   ============================================================ */
function PublicSite({ view, setView, onLogin, jobs }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            PlaceWise
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#why" className="hover:text-indigo-600 transition-colors">Why PlaceWise</a>
            <a href="#how" className="hover:text-indigo-600 transition-colors">How it works</a>
            <a href="#stats" className="hover:text-indigo-600 transition-colors">Impact</a>
          </div>
          <button onClick={() => setView("login")} className="rounded-lg bg-indigo-600 text-white text-sm font-semibold px-4 py-2 hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
            Sign In
          </button>
        </div>
      </nav>
      {view === "login" ? <LoginView onLogin={onLogin} onBack={() => setView("landing")} /> : <Landing setView={setView} jobs={jobs} onLogin={onLogin} />}
    </div>
  );
}

function Landing({ setView, jobs, onLogin }) {
  const [count, setCount] = useState({ s: 0, c: 0, p: 0 });
  useEffect(() => {
    const targets = { s: 2500, c: 120, p: 850 };
    const dur = 900; const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      setCount({ s: Math.round(targets.s * t), c: Math.round(targets.c * t), p: Math.round(targets.p * t) });
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50" />
        <div className="relative max-w-7xl mx-auto px-5 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge tone="info"><Sparkles size={12} /> Built for the Class of 2026</Badge>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              Smart Placement <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Management</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600 max-w-lg">
              Connecting students, companies and placement opportunities through one intelligent platform — with real-time eligibility scoring built in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setView("login")} className="rounded-xl bg-indigo-600 text-white font-semibold px-6 py-3 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center gap-2">
                Get Started <ArrowRight size={16} />
              </button>
              <button onClick={() => setView("login")} className="rounded-xl bg-white text-slate-700 font-semibold px-6 py-3 ring-1 ring-slate-200 hover:bg-slate-50 transition-colors">
                Explore Jobs
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {["AR","PM","SR","MP"].map((i) => <div key={i} className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center ring-2 ring-white">{i}</div>)}
              </div>
              Trusted by placement cells at 40+ colleges
            </div>
          </div>

          {/* dashboard mockup */}
          <div className="relative">
            <div className="rounded-2xl bg-white shadow-2xl ring-1 ring-slate-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="font-semibold text-slate-800 text-sm">Placement Overview</div>
                <Badge tone="success">Live</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-indigo-50 p-3">
                  <div className="text-xs text-indigo-500 font-medium">Placement Rate</div>
                  <div className="text-xl font-bold text-indigo-700">78%</div>
                </div>
                <div className="rounded-xl bg-violet-50 p-3">
                  <div className="text-xs text-violet-500 font-medium">Active Jobs</div>
                  <div className="text-xl font-bold text-violet-700">15</div>
                </div>
              </div>
              <div className="rounded-xl ring-1 ring-slate-100 p-3 mb-3">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2"><span>Ananya Rao — Accenture</span><Badge tone="info">82% Match</Badge></div>
                <ProgressBar value={82} />
              </div>
              <div className="rounded-xl ring-1 ring-slate-100 p-3">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2"><span>Sneha Reddy — IBM</span><Badge tone="success">94% Match</Badge></div>
                <ProgressBar value={94} tone="success" />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-white shadow-xl ring-1 ring-slate-100 px-4 py-3 hidden sm:flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" size={20} />
              <div className="text-xs"><div className="font-semibold text-slate-800">Selected @ IBM</div><div className="text-slate-500">₹8.5 LPA package</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="max-w-7xl mx-auto px-5 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center">Why Choose Our Platform?</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { icon: Users, t: "Student Management", d: "Rich profiles, skills, resumes & completion tracking." },
            { icon: Target, t: "Smart Eligibility", d: "Instant, explainable match scoring for every job." },
            { icon: Briefcase, t: "Job Opportunities", d: "Curated openings from top recruiting companies." },
            { icon: CalendarClock, t: "Interview Scheduling", d: "Calendar-based scheduling with reminders." },
            { icon: BarChart3, t: "Placement Analytics", d: "Live dashboards for the placement cell." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl bg-white p-5 ring-1 ring-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all">
              <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3"><f.icon size={18} /></div>
              <div className="font-semibold text-slate-800 text-sm">{f.t}</div>
              <div className="text-xs text-slate-500 mt-1">{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-5 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center">How It Works</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {["Create Profile","Find Opportunities","Check Eligibility","Apply","Attend Interview","Get Placed"].map((s, i) => (
              <div key={s} className="relative rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-100">
                <div className="text-3xl font-extrabold text-indigo-100">{String(i+1).padStart(2,"0")}</div>
                <div className="font-semibold text-slate-800 text-sm mt-2">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {[
            { v: `${count.s.toLocaleString()}+`, l: "Students" },
            { v: `${count.c}+`, l: "Companies" },
            { v: `${count.p}+`, l: "Placements" },
            { v: "₹12 LPA", l: "Highest Package" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white p-6 shadow-lg shadow-indigo-100">
              <div className="text-3xl font-extrabold tabular-nums">{s.v}</div>
              <div className="text-sm text-indigo-100 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-400">
        © 2026 PlaceWise — Smart Placement Management System. Built for academic demonstration.
      </footer>
    </div>
  );
}

function LoginView({ onLogin, onBack }) {
  const [role, setRole] = useState("student");
  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <button onClick={onBack} className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1 mb-6"><ChevronLeft size={16} /> Back to home</button>
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 shadow-sm p-7">
        <div className="text-xl font-bold text-slate-900">Sign in to PlaceWise</div>
        <p className="text-sm text-slate-500 mt-1">Use a demo account to explore the full platform — no signup required.</p>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          {["student","admin"].map((r) => (
            <button key={r} onClick={() => setRole(r)} className={cn("rounded-lg py-2 text-sm font-semibold transition-colors capitalize", role===r ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500")}>
              {r === "admin" ? "Placement Officer" : "Student"}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl ring-1 ring-slate-100 bg-slate-50 p-4 text-sm">
          <div className="font-medium text-slate-700 mb-1">Demo credentials</div>
          <div className="text-slate-500">Email: {role === "student" ? "ananya.rao@college.edu" : "admin@placewise.edu"}</div>
          <div className="text-slate-500">Password: demo1234</div>
          <Badge tone="warning" className="mt-2">Demo Mode — for class activity</Badge>
        </div>

        <label className="block text-xs font-medium text-slate-600 mt-5 mb-1">Email</label>
        <input disabled value={role === "student" ? "ananya.rao@college.edu" : "admin@placewise.edu"} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm bg-slate-50 text-slate-500" />
        <label className="block text-xs font-medium text-slate-600 mt-3 mb-1">Password</label>
        <input disabled value="••••••••" className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm bg-slate-50 text-slate-500" />

        <button onClick={() => onLogin(role)} className="mt-6 w-full rounded-xl bg-indigo-600 text-white font-semibold py-2.5 hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200">
          Continue as {role === "admin" ? "Placement Officer" : "Student"} Demo
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   SIDEBAR + TOPBAR
   ============================================================ */
const STUDENT_NAV = [
  { id: "student-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "jobs", label: "Job Listings", icon: Briefcase },
  { id: "applications", label: "My Applications", icon: FileCheck2 },
  { id: "interviews", label: "Interviews", icon: CalendarClock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "profile", label: "My Profile", icon: User },
];
const ADMIN_NAV = [
  { id: "admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "admin-students", label: "Students", icon: Users },
  { id: "admin-jobs", label: "Jobs", icon: Briefcase },
  { id: "admin-applications", label: "Applications", icon: FileCheck2 },
  { id: "admin-interviews", label: "Interviews", icon: CalendarClock },
];

function Sidebar({ role, view, goto, logout, mobileOpen, setMobileOpen, student }) {
  const nav = role === "student" ? STUDENT_NAV : ADMIN_NAV;
  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-5 font-bold text-slate-900">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white"><Sparkles size={18} /></div>
        PlaceWise
      </div>
      <nav className="flex-1 px-3 space-y-1">
        {nav.map((n) => (
          <button key={n.id} onClick={() => goto(n.id)}
            className={cn("w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              view === n.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50")}>
            <n.icon size={18} /> {n.label}
          </button>
        ))}
      </nav>
      <div className="px-3 pb-5">
        <button onClick={logout} className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors">
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </div>
  );
  return (
    <>
      <aside className="hidden lg:flex w-64 shrink-0 border-r border-slate-100 bg-white sticky top-0 h-screen">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl animate-[slideRight_.18s_ease]">
            <button onClick={() => setMobileOpen(false)} className="absolute right-3 top-4 text-slate-400"><X size={20} /></button>
            {content}
          </aside>
          <style>{`@keyframes slideRight{from{transform:translateX(-100%)}to{transform:translateX(0)}}`}</style>
        </div>
      )}
    </>
  );
}

function TopBar({ role, student, setMobileOpen, notifications, goto }) {
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        <button className="lg:hidden text-slate-500" onClick={() => setMobileOpen(true)}><Menu size={22} /></button>
        <div className="hidden lg:block text-sm text-slate-400">
          {role === "student" ? "Student Portal" : "Placement Officer Console"}
        </div>
        <div className="flex items-center gap-4">
          {role === "student" && (
            <button onClick={() => goto("notifications")} className="relative text-slate-500 hover:text-slate-700">
              <Bell size={20} />
              {unread > 0 && <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center">{unread}</span>}
            </button>
          )}
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm flex items-center justify-center">
              {role === "student" ? student?.photo : "PO"}
            </div>
            <div className="hidden sm:block text-sm">
              <div className="font-semibold text-slate-800 leading-tight">{role === "student" ? student?.name : "Placement Officer"}</div>
              <div className="text-xs text-slate-400 leading-tight">{role === "student" ? student?.usn : "Admin"}</div>
            </div>
          </div>
        </div>
      </div>
      {/* mobile bottom nav for student */}
    </header>
  );
}

/* ============================================================
   STUDENT APP ROUTER
   ============================================================ */
function StudentApp({ view, goto, student, jobs, applications, interviews, notifications, applyToJob, pushToast }) {
  const myApps = applications.filter((a) => a.studentId === student.id);
  const myInterviews = interviews.filter((i) => i.studentId === student.id);
  const myNotifs = notifications.filter((n) => n.studentId === student.id);

  return (
    <div className="pb-20 lg:pb-0">
      {view === "student-dashboard" && <StudentDashboard student={student} jobs={jobs} myApps={myApps} myInterviews={myInterviews} myNotifs={myNotifs} goto={goto} />}
      {view === "jobs" && <JobsView student={student} jobs={jobs} applications={myApps} applyToJob={applyToJob} />}
      {view === "applications" && <ApplicationsView student={student} apps={myApps} jobs={jobs} />}
      {view === "interviews" && <InterviewsView interviews={myInterviews} jobs={jobs} isAdmin={false} />}
      {view === "notifications" && <NotificationsView notifs={myNotifs} />}
      {view === "profile" && <ProfileView student={student} pushToast={pushToast} />}
      <MobileBottomNav nav={STUDENT_NAV.slice(0,5)} view={view} goto={goto} />
    </div>
  );
}

function MobileBottomNav({ nav, view, goto }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white border-t border-slate-100 flex justify-around py-2 px-1">
      {nav.map((n) => (
        <button key={n.id} onClick={() => goto(n.id)} className={cn("flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-medium", view===n.id ? "text-indigo-600" : "text-slate-400")}>
          <n.icon size={19} />{n.label.split(" ")[0]}
        </button>
      ))}
    </div>
  );
}

/* ---------------- STUDENT DASHBOARD ---------------- */
function StudentDashboard({ student, jobs, myApps, myInterviews, myNotifs, goto }) {
  const eligibleJobs = jobs.filter((j) => computeEligibility(student, j).eligible);
  const appliedJobIds = new Set(myApps.map((a) => a.jobId));
  const recommended = eligibleJobs.filter((j) => !appliedJobIds.has(j.id)).sort((a,b)=>computeEligibility(student,b).overallMatch - computeEligibility(student,a).overallMatch).slice(0,3);

  const shortlisted = myApps.filter((a) => ["Shortlisted","Aptitude Test","Technical Interview","HR Interview","Selected"].includes(a.status)).length;
  const selected = myApps.filter((a) => a.status === "Selected").length;

  const funnelData = [
    { name: "Applications", value: myApps.length },
    { name: "Shortlisted", value: shortlisted },
    { name: "Interviews", value: myInterviews.length },
    { name: "Offers", value: selected },
  ];

  const timelineSteps = ["Profile Created","Application Submitted","Shortlisted","Interview","Selected"];
  const timelineIndex = selected ? 4 : myInterviews.length ? 3 : shortlisted ? 2 : myApps.length ? 1 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {student.name.split(" ")[0]} 👋</h1>
          <p className="text-sm text-slate-500 mt-0.5">Here's what's happening with your placements today.</p>
        </div>
        <Badge tone={student.placementStatus === "Placed" ? "success" : "info"}>
          <BadgeCheck size={13} /> {student.placementStatus}
        </Badge>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FileCheck2} label="Applications" value={myApps.length} tone="indigo" />
        <StatCard icon={ListChecks} label="Shortlisted" value={shortlisted} tone="purple" />
        <StatCard icon={CalendarClock} label="Interviews" value={myInterviews.length} tone="cyan" />
        <StatCard icon={Award} label="Offers" value={selected} tone="emerald" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="font-semibold text-slate-800">Profile Completion</div>
            <span className="text-sm font-bold text-indigo-600">{student.profileCompletion}%</span>
          </div>
          <ProgressBar value={student.profileCompletion} tone={student.profileCompletion > 85 ? "success" : "primary"} />
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            <div><div className="text-slate-400 text-xs">CGPA</div><div className="font-semibold text-slate-800">{student.cgpa}</div></div>
            <div><div className="text-slate-400 text-xs">Backlogs</div><div className="font-semibold text-slate-800">{student.backlogs}</div></div>
            <div><div className="text-slate-400 text-xs">Skills</div><div className="font-semibold text-slate-800">{student.skills.length}</div></div>
            <div><div className="text-slate-400 text-xs">Certifications</div><div className="font-semibold text-slate-800">{student.certifications.length}</div></div>
          </div>
          <button onClick={() => goto("profile")} className="mt-4 text-sm font-medium text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all">
            Complete your profile <ArrowRight size={14} />
          </button>
        </div>

        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-3">Application Funnel</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={funnelData} layout="vertical" margin={{ left: 0, right: 10 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "#F8FAFC" }} />
              <Bar dataKey="value" radius={[0,6,6,0]} fill={COLORS.primary} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-4">Placement Progress</div>
          <div className="space-y-0">
            {timelineSteps.map((s, i) => (
              <div key={s} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={cn("h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold", i <= timelineIndex ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400")}>
                    {i <= timelineIndex ? <CheckCircle2 size={14} /> : i+1}
                  </div>
                  {i < timelineSteps.length - 1 && <div className={cn("w-0.5 flex-1 min-h-[18px]", i < timelineIndex ? "bg-indigo-600" : "bg-slate-100")} />}
                </div>
                <div className={cn("pb-4 text-sm", i <= timelineIndex ? "text-slate-800 font-medium" : "text-slate-400")}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="font-semibold text-slate-800">Recommended For You</div>
            <button onClick={() => goto("jobs")} className="text-xs font-medium text-indigo-600">View all</button>
          </div>
          {recommended.length === 0 ? (
            <EmptyState icon={Target} title="No new recommendations" subtitle="You've applied to all your top matches — check back soon for new openings." />
          ) : (
            <div className="space-y-3">
              {recommended.map((j) => {
                const el = computeEligibility(student, j);
                return (
                  <div key={j.id} className="flex items-center gap-3 rounded-xl ring-1 ring-slate-100 p-3 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => goto("jobs")}>
                    <CompanyLogo companyId={j.companyId} size={38} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-800 truncate">{j.title}</div>
                      <div className="text-xs text-slate-400">{cmp(j.companyId).name} · {j.location}</div>
                    </div>
                    <Badge tone="success">{el.overallMatch}% Match</Badge>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="font-semibold text-slate-800">Recent Notifications</div>
          <button onClick={() => goto("notifications")} className="text-xs font-medium text-indigo-600">View all</button>
        </div>
        {myNotifs.slice(0,3).map((n) => (
          <div key={n.id} className="flex items-start gap-3 py-2.5 border-b last:border-0 border-slate-50">
            <div className={cn("h-2 w-2 rounded-full mt-1.5 shrink-0", n.read ? "bg-slate-200" : "bg-indigo-500")} />
            <div className="text-sm text-slate-600">{n.text}<div className="text-xs text-slate-400 mt-0.5">{n.time}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- JOBS VIEW ---------------- */
function JobsView({ student, jobs, applications, applyToJob }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ mode: "All", location: "All", eligible: "All", sort: "deadline" });
  const [showFilters, setShowFilters] = useState(false);
  const [activeJob, setActiveJob] = useState(null);

  const appliedJobIds = new Set(applications.map((a) => a.jobId));
  const locations = ["All", ...new Set(jobs.map((j) => j.location))];
  const modes = ["All", "On-site", "Hybrid", "Remote"];

  const filtered = useMemo(() => {
    let list = jobs.filter((j) => {
      const q = query.toLowerCase();
      const matchesQuery = !q || j.title.toLowerCase().includes(q) || cmp(j.companyId).name.toLowerCase().includes(q) || j.skills.some(s=>s.toLowerCase().includes(q)) || j.location.toLowerCase().includes(q);
      const matchesMode = filters.mode === "All" || j.mode === filters.mode;
      const matchesLoc = filters.location === "All" || j.location === filters.location;
      const el = computeEligibility(student, j);
      const matchesEligible = filters.eligible === "All" || (filters.eligible === "Eligible" ? el.eligible : !el.eligible);
      return matchesQuery && matchesMode && matchesLoc && matchesEligible;
    });
    if (filters.sort === "deadline") list = [...list].sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    if (filters.sort === "match") list = [...list].sort((a,b) => computeEligibility(student,b).overallMatch - computeEligibility(student,a).overallMatch);
    if (filters.sort === "ctc") list = [...list].sort((a,b) => parseFloat(b.ctc) - parseFloat(a.ctc));
    return list;
  }, [jobs, query, filters, student]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Job Listings</h1>
        <p className="text-sm text-slate-500 mt-0.5">{filtered.length} of {jobs.length} opportunities</p>
      </div>

      <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-100 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by company, role, skill or location..."
              className="w-full rounded-xl ring-1 ring-slate-200 pl-9 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-400 outline-none transition-shadow" />
          </div>
          <button onClick={() => setShowFilters((s) => !s)} className="rounded-xl ring-1 ring-slate-200 px-4 flex items-center gap-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Filter size={15} /> Filters
          </button>
        </div>
        {showFilters && (
          <div className="grid sm:grid-cols-4 gap-2 pt-2 border-t border-slate-50">
            <select value={filters.mode} onChange={(e)=>setFilters(f=>({...f,mode:e.target.value}))} className="rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {modes.map((m) => <option key={m}>{m}</option>)}
            </select>
            <select value={filters.location} onChange={(e)=>setFilters(f=>({...f,location:e.target.value}))} className="rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {locations.map((m) => <option key={m}>{m}</option>)}
            </select>
            <select value={filters.eligible} onChange={(e)=>setFilters(f=>({...f,eligible:e.target.value}))} className="rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              <option>All</option><option>Eligible</option><option>Not Eligible</option>
            </select>
            <select value={filters.sort} onChange={(e)=>setFilters(f=>({...f,sort:e.target.value}))} className="rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              <option value="deadline">Sort: Deadline (Soonest)</option>
              <option value="match">Sort: Best Match</option>
              <option value="ctc">Sort: Highest CTC</option>
            </select>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="No jobs match your search" subtitle="Try adjusting your filters or search keywords." />
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((j) => (
            <JobCard key={j.id} job={j} student={student} applied={appliedJobIds.has(j.id)} onOpen={() => setActiveJob(j)} />
          ))}
        </div>
      )}

      <JobDetailModal job={activeJob} student={student} onClose={() => setActiveJob(null)} applied={activeJob && appliedJobIds.has(activeJob.id)} applyToJob={applyToJob} />
    </div>
  );
}

function JobCard({ job, student, applied, onOpen }) {
  const el = computeEligibility(student, job);
  const dleft = daysUntil(job.deadline);
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col">
      <div className="flex items-start gap-3">
        <CompanyLogo companyId={job.companyId} />
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-slate-800 truncate">{job.title}</div>
          <div className="text-xs text-slate-500">{cmp(job.companyId).name}</div>
        </div>
        <Badge tone={el.eligible ? "success" : "danger"}>{el.eligible ? "Eligible" : "Not Eligible"}</Badge>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
        <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
        <span className="flex items-center gap-1"><IndianRupee size={12} />{job.ctc}</span>
        <span className="flex items-center gap-1"><Layers size={12} />{job.mode}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {job.skills.slice(0,3).map((s) => <span key={s} className="text-[11px] bg-slate-50 text-slate-600 rounded-md px-2 py-0.5 ring-1 ring-slate-100">{s}</span>)}
        {job.skills.length > 3 && <span className="text-[11px] text-slate-400">+{job.skills.length-3} more</span>}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-slate-400">Min CGPA <b className="text-slate-600">{job.minCgpa}</b></span>
        <span className={cn("font-medium", dleft <= 7 ? "text-rose-500" : "text-slate-400")}>{dleft > 0 ? `${dleft}d left` : "Closed"}</span>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-50 flex gap-2">
        <button onClick={onOpen} className="flex-1 rounded-lg ring-1 ring-slate-200 text-slate-700 text-sm font-medium py-2 hover:bg-slate-50 transition-colors">View Details</button>
        <button onClick={onOpen} disabled={applied} className={cn("flex-1 rounded-lg text-sm font-semibold py-2 transition-colors",
          applied ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700")}>
          {applied ? "Applied" : "Apply Now"}
        </button>
      </div>
    </div>
  );
}

function JobDetailModal({ job, student, onClose, applied, applyToJob }) {
  const [confirming, setConfirming] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => { setConfirming(false); setSubmitted(false); }, [job]);
  if (!job) return null;
  const el = computeEligibility(student, job);
  const c = cmp(job.companyId);

  return (
    <Modal open={!!job} onClose={onClose} wide>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <CompanyLogo companyId={job.companyId} size={52} />
            <div>
              <div className="text-lg font-bold text-slate-900">{job.title}</div>
              <div className="text-sm text-slate-500">{c.name} · {job.location}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl bg-slate-50 p-3"><div className="text-xs text-slate-400">CTC</div><div className="font-semibold">{job.ctc}</div></div>
          <div className="rounded-xl bg-slate-50 p-3"><div className="text-xs text-slate-400">Work Mode</div><div className="font-semibold">{job.mode}</div></div>
          <div className="rounded-xl bg-slate-50 p-3"><div className="text-xs text-slate-400">Type</div><div className="font-semibold">{job.type}</div></div>
          <div className="rounded-xl bg-slate-50 p-3"><div className="text-xs text-slate-400">Deadline</div><div className="font-semibold">{job.deadline}</div></div>
        </div>

        <p className="mt-4 text-sm text-slate-600 leading-relaxed">{job.description}</p>

        <div className="mt-4">
          <div className="text-xs font-medium text-slate-500 mb-1.5">Required Skills</div>
          <div className="flex flex-wrap gap-1.5">
            {job.skills.map((s) => {
              const has = el.matchedSkills.includes(s);
              return <span key={s} className={cn("text-xs rounded-md px-2 py-1 ring-1", has ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-slate-50 text-slate-500 ring-slate-100")}>{has && "✓ "}{s}</span>;
            })}
          </div>
        </div>

        <div className="mt-4">
          <div className="text-xs font-medium text-slate-500 mb-1.5">Selection Process</div>
          <div className="flex flex-wrap gap-2">
            {job.process.map((p, i) => (
              <div key={p} className="flex items-center gap-1 text-xs text-slate-600 bg-slate-50 ring-1 ring-slate-100 rounded-full px-3 py-1">
                <span className="font-bold text-indigo-500">{i+1}</span>{p}
              </div>
            ))}
          </div>
        </div>

        {/* ELIGIBILITY CHECKER */}
        <div className="mt-6 rounded-2xl ring-1 ring-slate-100 p-5 bg-gradient-to-br from-slate-50 to-white">
          <div className="flex items-center gap-2 mb-4 font-semibold text-slate-800"><ShieldCheck size={17} className="text-indigo-600" /> Smart Eligibility Result</div>
          <div className="grid sm:grid-cols-[auto_1fr] gap-6 items-center">
            <div className="flex justify-center sm:justify-start gap-4">
              <MatchGauge value={el.overallMatch} label="Job Match" />
            </div>
            <div className="grid grid-cols-3 gap-3 w-full">
              <MiniMetric label="Skills Match" value={el.skillsMatchPct} />
              <MiniMetric label="Academic Match" value={el.academicMatchPct} />
              <MiniMetric label="Eligibility Match" value={el.eligibilityMatchPct} />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            {el.reasons.map((r) => (
              <div key={r.label} className="flex items-center justify-between text-sm bg-white rounded-lg ring-1 ring-slate-100 px-3 py-2">
                <span className="flex items-center gap-2 text-slate-700">
                  {r.pass ? <CheckCircle2 size={15} className="text-emerald-500" /> : <XCircle size={15} className="text-rose-500" />}
                  {r.label}
                </span>
                <span className="text-xs text-slate-400">{r.detail}</span>
              </div>
            ))}
            <div className="flex items-center justify-between text-sm bg-white rounded-lg ring-1 ring-slate-100 px-3 py-2">
              <span className="flex items-center gap-2 text-slate-700">
                <AlertTriangle size={15} className="text-amber-500" /> Required Skills
              </span>
              <span className="text-xs text-slate-400">{el.matchedSkills.length}/{job.skills.length} matched</span>
            </div>
          </div>
          <div className={cn("mt-4 rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2",
            el.eligible ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-rose-50 text-rose-700 ring-1 ring-rose-200")}>
            {el.eligible ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
            Overall: {el.eligible ? "Eligible to Apply" : "Not Eligible to Apply"}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {applied ? (
            <div className="flex-1 rounded-xl bg-slate-100 text-slate-500 text-sm font-semibold py-3 text-center">✓ Application already submitted</div>
          ) : submitted ? (
            <div className="flex-1 rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 text-sm font-semibold py-3 text-center flex items-center justify-center gap-2">
              <CheckCircle2 size={16} /> Application submitted!
            </div>
          ) : confirming ? (
            <div className="flex-1 space-y-2">
              <div className="text-xs text-slate-500 text-center">Confirm you want to apply to {job.title} at {c.name}?</div>
              <div className="flex gap-2">
                <button onClick={() => setConfirming(false)} className="flex-1 rounded-xl ring-1 ring-slate-200 text-sm font-medium py-2.5">Cancel</button>
                <button onClick={() => { const ok = applyToJob(student.id, job.id); if (ok) setSubmitted(true); }} className="flex-1 rounded-xl bg-indigo-600 text-white text-sm font-semibold py-2.5 hover:bg-indigo-700">Submit Application</button>
              </div>
            </div>
          ) : (
            <button onClick={() => setConfirming(true)} disabled={!el.eligible}
              className={cn("flex-1 rounded-xl text-sm font-semibold py-3 transition-colors", el.eligible ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-slate-100 text-slate-400 cursor-not-allowed")}>
              {el.eligible ? "Apply Now" : "Not Eligible — Cannot Apply"}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}

const MiniMetric = ({ label, value }) => (
  <div className="rounded-xl bg-white ring-1 ring-slate-100 p-3 text-center">
    <div className="text-lg font-bold text-slate-800">{value}%</div>
    <div className="text-[10px] text-slate-400 mt-0.5">{label}</div>
    <ProgressBar value={value} className="mt-2" tone={value>=70?"success":value>=40?"warning":"danger"} />
  </div>
);

/* ---------------- APPLICATIONS VIEW ---------------- */
function ApplicationsView({ student, apps, jobs }) {
  if (apps.length === 0) {
    return <EmptyState icon={FileCheck2} title="No applications yet" subtitle="Start exploring jobs that match your skills and apply to kick things off." />;
  }
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">My Applications</h1>
      <div className="space-y-4">
        {apps.map((a) => {
          const job = jobs.find((j) => j.id === a.jobId);
          if (!job) return null;
          const isRejected = a.status === "Rejected";
          const flow = isRejected ? [...a.history] : STATUS_FLOW;
          const currentIdx = isRejected ? flow.length - 1 : STATUS_FLOW.indexOf(a.status);
          return (
            <div key={a.id} className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <CompanyLogo companyId={job.companyId} size={40} />
                  <div>
                    <div className="font-semibold text-slate-800">{job.title}</div>
                    <div className="text-xs text-slate-400">{cmp(job.companyId).name} · Applied {a.appliedOn}</div>
                  </div>
                </div>
                <Badge tone={isRejected ? "danger" : a.status === "Selected" ? "success" : "info"}>{a.status}</Badge>
              </div>
              {isRejected ? (
                <div className="text-sm text-rose-600 bg-rose-50 ring-1 ring-rose-100 rounded-lg px-3 py-2">Application not shortlisted for further rounds this cycle.</div>
              ) : (
                <div className="flex items-center overflow-x-auto pb-1">
                  {STATUS_FLOW.map((s, i) => (
                    <div key={s} className="flex items-center shrink-0">
                      <div className="flex flex-col items-center gap-1 w-24">
                        <div className={cn("h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-bold", i <= currentIdx ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400")}>
                          {i <= currentIdx ? <CheckCircle2 size={14} /> : i+1}
                        </div>
                        <span className={cn("text-[10px] text-center leading-tight", i<=currentIdx ? "text-slate-700 font-medium" : "text-slate-400")}>{s}</span>
                      </div>
                      {i < STATUS_FLOW.length - 1 && <div className={cn("h-0.5 w-8 sm:w-12 -mt-5", i < currentIdx ? "bg-indigo-600" : "bg-slate-100")} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- INTERVIEWS VIEW ---------------- */
function InterviewsView({ interviews, jobs, isAdmin, students }) {
  if (interviews.length === 0) {
    return <EmptyState icon={CalendarClock} title="No interviews scheduled" subtitle="Once you're shortlisted, interview details will appear here." />;
  }
  const typeIcon = { Online: Video, Offline: MapPinned, Technical: Zap, HR: PhoneCall, Aptitude: BookOpen, "Group Discussion": Users, "Final Interview": Award };
  return (
    <div className="space-y-5">
      {!isAdmin && <h1 className="text-2xl font-bold text-slate-900">Upcoming Interviews</h1>}
      <div className="grid sm:grid-cols-2 gap-4">
        {interviews.map((iv) => {
          const job = jobs.find((j) => j.id === iv.jobId);
          const stu = students?.find((s) => s.id === iv.studentId);
          const Icon = typeIcon[iv.type] || Video;
          const dleft = daysUntil(iv.date);
          const statusTone = { Scheduled: "info", Completed: "neutral", Rescheduled: "warning", Cancelled: "danger", Selected: "success", Rejected: "danger" }[iv.status] || "neutral";
          return (
            <div key={iv.id} className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <CompanyLogo companyId={job.companyId} size={40} />
                  <div>
                    <div className="font-semibold text-slate-800">{job.title}</div>
                    <div className="text-xs text-slate-400">{cmp(job.companyId).name}{stu ? ` · ${stu.name}` : ""}</div>
                  </div>
                </div>
                <Badge tone={statusTone}>{iv.status}</Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><CalendarDays size={14} className="text-indigo-500" />{iv.date}</div>
                <div className="flex items-center gap-2 text-slate-600"><Clock size={14} className="text-indigo-500" />{iv.time}</div>
                <div className="flex items-center gap-2 text-slate-600"><Icon size={14} className="text-indigo-500" />{iv.type} · {iv.round}</div>
                <div className="flex items-center gap-2 text-slate-600 truncate"><MapPin size={14} className="text-indigo-500" />{iv.location}</div>
              </div>
              {iv.notes && <div className="mt-3 text-xs text-slate-500 bg-slate-50 rounded-lg px-3 py-2">{iv.notes}</div>}
              <div className="mt-4 flex items-center justify-between">
                <span className={cn("text-xs font-semibold flex items-center gap-1", dleft <= 1 ? "text-rose-500" : "text-indigo-600")}>
                  <Clock size={12} /> {dleft > 0 ? `In ${dleft} day${dleft>1?"s":""}` : dleft === 0 ? "Today" : "Past"}
                </span>
                <button className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1">
                  <Download size={12} /> Add to Calendar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- NOTIFICATIONS ---------------- */
function NotificationsView({ notifs }) {
  if (notifs.length === 0) return <EmptyState icon={Bell} title="You're all caught up" subtitle="New notifications about your applications and interviews will appear here." />;
  const iconFor = { success: CheckCircle2, warning: AlertTriangle, info: Bell };
  const toneFor = { success: "text-emerald-500", warning: "text-amber-500", info: "text-indigo-500" };
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 divide-y divide-slate-50">
        {notifs.map((n) => {
          const Icon = iconFor[n.type] || Bell;
          return (
            <div key={n.id} className={cn("flex items-start gap-3 p-4", !n.read && "bg-indigo-50/30")}>
              <Icon size={18} className={cn("mt-0.5 shrink-0", toneFor[n.type])} />
              <div className="flex-1">
                <div className="text-sm text-slate-700">{n.text}</div>
                <div className="text-xs text-slate-400 mt-0.5">{n.time}</div>
              </div>
              {!n.read && <div className="h-2 w-2 rounded-full bg-indigo-500 mt-2 shrink-0" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- PROFILE VIEW ---------------- */
function ProfileView({ student, pushToast }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(student);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <button onClick={() => { if (editing) pushToast("Profile updated successfully."); setEditing((e) => !e); }}
          className="rounded-lg bg-indigo-600 text-white text-sm font-semibold px-4 py-2 hover:bg-indigo-700 flex items-center gap-2">
          <Edit3 size={14} /> {editing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>

      <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-100">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center text-2xl font-bold">{student.photo}</div>
            <button className="text-xs font-medium text-indigo-600 flex items-center gap-1"><Upload size={12} /> Upload Photo</button>
          </div>
          <div className="flex-1 grid sm:grid-cols-2 gap-4">
            <Field label="Full Name" value={form.name} icon={User} editing={editing} onChange={(v)=>setForm(f=>({...f,name:v}))} />
            <Field label="USN / Student ID" value={form.usn} icon={BadgeCheck} editing={false} />
            <Field label="Email" value={form.email} icon={Mail} editing={editing} onChange={(v)=>setForm(f=>({...f,email:v}))} />
            <Field label="Phone" value={form.phone} icon={Phone} editing={editing} onChange={(v)=>setForm(f=>({...f,phone:v}))} />
            <Field label="Date of Birth" value={form.dob} icon={Cake} editing={false} />
            <Field label="Gender" value={form.gender} icon={User} editing={false} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-3 flex items-center gap-2"><GraduationCap size={16} className="text-indigo-600" /> Academic Info</div>
          <InfoRow label="Department" value={student.department} />
          <InfoRow label="Course" value={student.course} />
          <InfoRow label="Semester" value={student.semester} />
          <InfoRow label="Graduation Year" value={student.gradYear} />
          <InfoRow label="CGPA" value={student.cgpa} />
          <InfoRow label="Backlogs" value={student.backlogs} />
        </div>

        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-3 flex items-center gap-2"><Star size={16} className="text-indigo-600" /> Skills & Certifications</div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {student.skills.map((s) => <span key={s} className="text-xs bg-indigo-50 text-indigo-700 rounded-md px-2 py-1">{s}</span>)}
            {editing && <button className="text-xs bg-slate-50 text-slate-500 rounded-md px-2 py-1 flex items-center gap-1 ring-1 ring-dashed ring-slate-200"><Plus size={11}/>Add Skill</button>}
          </div>
          <div className="text-xs text-slate-400 mb-1.5">Certifications</div>
          <ul className="space-y-1">
            {student.certifications.length ? student.certifications.map((c) => <li key={c} className="text-sm text-slate-600 flex items-center gap-1.5"><Award size={12} className="text-amber-500"/>{c}</li>) : <li className="text-sm text-slate-400">None added yet</li>}
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-3 flex items-center gap-2"><Briefcase size={16} className="text-indigo-600" /> Projects & Experience</div>
          <ul className="space-y-1.5 mb-3">
            {student.projects.map((p) => <li key={p} className="text-sm text-slate-600 flex items-start gap-1.5"><ChevronRight size={13} className="text-indigo-400 mt-0.5"/>{p}</li>)}
          </ul>
          <div className="text-xs text-slate-400 mb-1">Internship</div>
          <div className="text-sm text-slate-600">{student.internship || "No internship experience added"}</div>
          <div className="mt-3 pt-3 border-t border-slate-50 flex items-center justify-between">
            <span className="text-xs text-slate-400">Resume</span>
            {student.resume ? (
              <span className="text-xs font-medium text-indigo-600 flex items-center gap-1"><FileCheck2 size={12}/>{student.resume}</span>
            ) : (
              <button className="text-xs font-medium text-indigo-600 flex items-center gap-1"><Upload size={12}/>Upload Resume</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const Field = ({ label, value, icon: Icon, editing, onChange }) => (
  <div>
    <label className="text-xs text-slate-400 flex items-center gap-1 mb-1"><Icon size={11}/>{label}</label>
    {editing && onChange ? (
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-400 outline-none" />
    ) : (
      <div className="text-sm font-medium text-slate-700">{value}</div>
    )}
  </div>
);
const InfoRow = ({ label, value }) => (
  <div className="flex items-center justify-between py-1.5 text-sm border-b border-slate-50 last:border-0">
    <span className="text-slate-400">{label}</span><span className="font-medium text-slate-700">{value}</span>
  </div>
);

/* ============================================================
   ADMIN APP ROUTER
   ============================================================ */
function AdminApp({ view, goto, students, jobs, applications, interviews, activities, addJob, deleteJob, updateApplicationStatus, scheduleInterview, pushToast }) {
  return (
    <div>
      {view === "admin-dashboard" && <AdminDashboard students={students} jobs={jobs} applications={applications} interviews={interviews} activities={activities} />}
      {view === "admin-students" && <AdminStudents students={students} applications={applications} />}
      {view === "admin-jobs" && <AdminJobs jobs={jobs} addJob={addJob} deleteJob={deleteJob} applications={applications} />}
      {view === "admin-applications" && <AdminApplications applications={applications} students={students} jobs={jobs} updateApplicationStatus={updateApplicationStatus} />}
      {view === "admin-interviews" && <AdminInterviews interviews={interviews} students={students} jobs={jobs} applications={applications} scheduleInterview={scheduleInterview} />}
    </div>
  );
}

function AdminDashboard({ students, jobs, applications, interviews, activities }) {
  const placed = students.filter((s) => s.placementStatus === "Placed").length;
  const placementPct = Math.round((placed / students.length) * 100);
  const shortlisted = applications.filter((a) => ["Shortlisted","Aptitude Test","Technical Interview","HR Interview","Selected"].includes(a.status)).length;

  const deptData = DEPARTMENTS.map((d, i) => ({
    name: d,
    students: students.filter((s) => s.department === d).length,
    placed: students.filter((s) => s.department === d && s.placementStatus === "Placed").length,
    fill: DEPT_COLORS[i % DEPT_COLORS.length],
  })).filter((d) => d.students > 0);

  const companyHiring = COMPANIES.map((c) => ({
    name: c.short,
    applications: applications.filter((a) => jobs.find((j) => j.id === a.jobId)?.companyId === c.id).length,
  })).filter((c) => c.applications > 0).sort((a,b)=>b.applications-a.applications).slice(0,6);

  const trend = [
    { month: "Apr", applications: 20, placements: 2 },
    { month: "May", applications: 35, placements: 4 },
    { month: "Jun", applications: 48, placements: 6 },
    { month: "Jul", applications: 62, placements: 9 },
    { month: "Aug", applications: applications.length, placements: placed },
  ];

  const activityIcon = { success: CheckCircle2, info: Bell, warning: AlertTriangle };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Placement Cell Overview</h1>
        <p className="text-sm text-slate-500 mt-0.5">Live snapshot of registrations, applications and placements.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Registered Students" value={students.length} tone="indigo" trend="+3 this week" />
        <StatCard icon={Briefcase} label="Active Jobs" value={jobs.filter(j=>j.status==="Open").length} tone="purple" />
        <StatCard icon={FileCheck2} label="Applications" value={applications.length} tone="cyan" trend="+12%" />
        <StatCard icon={ListChecks} label="Shortlisted" value={shortlisted} tone="amber" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CalendarClock} label="Scheduled Interviews" value={interviews.filter(i=>i.status==="Scheduled").length} tone="cyan" />
        <StatCard icon={Award} label="Placed Students" value={placed} tone="emerald" />
        <StatCard icon={TrendingUp} label="Placement Percentage" value={`${placementPct}%`} tone="indigo" />
        <StatCard icon={Building2} label="Partner Companies" value={COMPANIES.length} tone="purple" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><Activity size={16} className="text-indigo-600"/>Placement Trends</div>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="applications" stroke={COLORS.primary} strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="placements" stroke={COLORS.cyan} strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><PieIcon size={16} className="text-indigo-600"/>Department-wise Students</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={deptData} dataKey="students" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={3}>
                {deptData.map((d, i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 justify-center mt-2">
            {deptData.map((d) => <span key={d.name} className="text-[11px] flex items-center gap-1 text-slate-500"><span className="h-2 w-2 rounded-full" style={{background:d.fill}}/>{d.name}</span>)}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-indigo-600"/>Company-wise Hiring Activity</div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={companyHiring}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "#F8FAFC" }} />
              <Bar dataKey="applications" radius={[8,8,0,0]} fill={COLORS.accent} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
          <div className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><Clock size={16} className="text-indigo-600"/>Recent Activity</div>
          <div className="space-y-3 max-h-[230px] overflow-y-auto pr-1">
            {activities.map((a) => {
              const Icon = activityIcon[a.type] || Bell;
              return (
                <div key={a.id} className="flex items-start gap-2.5 text-sm">
                  <Icon size={14} className={cn("mt-0.5 shrink-0", a.type==="success"?"text-emerald-500":"text-indigo-500")} />
                  <div><div className="text-slate-600 leading-snug">{a.text}</div><div className="text-xs text-slate-400">{a.time}</div></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminStudents({ students, applications }) {
  const [query, setQuery] = useState("");
  const filtered = students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.usn.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Students</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
          <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search students..." className="rounded-xl ring-1 ring-slate-200 pl-9 pr-3 py-2 text-sm w-64 focus:ring-2 focus:ring-indigo-400 outline-none" />
        </div>
      </div>
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[760px]">
          <thead>
            <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
              <th className="px-4 py-3 font-medium">Student</th><th className="px-4 py-3 font-medium">Dept</th>
              <th className="px-4 py-3 font-medium">CGPA</th><th className="px-4 py-3 font-medium">Backlogs</th>
              <th className="px-4 py-3 font-medium">Applications</th><th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                <td className="px-4 py-3 flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center">{s.photo}</div>
                  <div><div className="font-medium text-slate-800">{s.name}</div><div className="text-xs text-slate-400">{s.usn}</div></div>
                </td>
                <td className="px-4 py-3 text-slate-600">{s.department}</td>
                <td className="px-4 py-3 text-slate-600">{s.cgpa}</td>
                <td className="px-4 py-3 text-slate-600">{s.backlogs}</td>
                <td className="px-4 py-3 text-slate-600">{applications.filter(a=>a.studentId===s.id).length}</td>
                <td className="px-4 py-3"><Badge tone={s.placementStatus==="Placed"?"success":s.placementStatus==="In Progress"?"info":"neutral"}>{s.placementStatus}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminJobs({ jobs, addJob, deleteJob, applications }) {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Job Postings</h1>
        <button onClick={() => setShowForm(true)} className="rounded-lg bg-indigo-600 text-white text-sm font-semibold px-4 py-2 hover:bg-indigo-700 flex items-center gap-2">
          <Plus size={15} /> Post New Job
        </button>
      </div>
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[820px]">
          <thead>
            <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
              <th className="px-4 py-3 font-medium">Company / Role</th><th className="px-4 py-3 font-medium">CTC</th>
              <th className="px-4 py-3 font-medium">Min CGPA</th><th className="px-4 py-3 font-medium">Applications</th>
              <th className="px-4 py-3 font-medium">Deadline</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                <td className="px-4 py-3 flex items-center gap-2.5">
                  <CompanyLogo companyId={j.companyId} size={34} />
                  <div><div className="font-medium text-slate-800">{j.title}</div><div className="text-xs text-slate-400">{cmp(j.companyId).name}</div></div>
                </td>
                <td className="px-4 py-3 text-slate-600">{j.ctc}</td>
                <td className="px-4 py-3 text-slate-600">{j.minCgpa}</td>
                <td className="px-4 py-3 text-slate-600">{applications.filter(a=>a.jobId===j.id).length}</td>
                <td className="px-4 py-3 text-slate-600">{j.deadline}</td>
                <td className="px-4 py-3"><Badge tone={j.status==="Open"?"success":"neutral"}>{j.status}</Badge></td>
                <td className="px-4 py-3"><button onClick={() => deleteJob(j.id)} className="text-slate-400 hover:text-rose-500"><Trash2 size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <NewJobModal open={showForm} onClose={() => setShowForm(false)} addJob={addJob} />
    </div>
  );
}

function NewJobModal({ open, onClose, addJob }) {
  const blank = { companyId: "tcs", title: "", type: "Full-time", location: "", mode: "On-site", ctc: "", minCgpa: 6, maxBacklogs: 1, skills: "", courses: ["BCA"], departments: ["BCA"], gradYears: [2026], deadline: "2026-10-01", process: ["Aptitude Test","Technical Interview"], description: "" };
  const [form, setForm] = useState(blank);
  useEffect(() => { if (open) setForm(blank); }, [open]);
  const submit = () => {
    if (!form.title || !form.location || !form.ctc) return;
    addJob({ ...form, skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean) });
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} wide>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-bold text-slate-900">Post a New Job</div>
          <button onClick={onClose}><X size={20} className="text-slate-400" /></button>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div><label className="text-xs text-slate-500 mb-1 block">Company</label>
            <select value={form.companyId} onChange={(e)=>setForm(f=>({...f,companyId:e.target.value}))} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {COMPANIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <TextInput label="Job Title" value={form.title} onChange={(v)=>setForm(f=>({...f,title:v}))} placeholder="e.g. Software Engineer" />
          <TextInput label="Location" value={form.location} onChange={(v)=>setForm(f=>({...f,location:v}))} placeholder="e.g. Bengaluru" />
          <TextInput label="CTC" value={form.ctc} onChange={(v)=>setForm(f=>({...f,ctc:v}))} placeholder="e.g. 4.5 LPA" />
          <TextInput label="Minimum CGPA" type="number" value={form.minCgpa} onChange={(v)=>setForm(f=>({...f,minCgpa:parseFloat(v)}))} />
          <TextInput label="Max Backlogs" type="number" value={form.maxBacklogs} onChange={(v)=>setForm(f=>({...f,maxBacklogs:parseInt(v)}))} />
          <TextInput label="Application Deadline" type="date" value={form.deadline} onChange={(v)=>setForm(f=>({...f,deadline:v}))} />
          <div><label className="text-xs text-slate-500 mb-1 block">Work Mode</label>
            <select value={form.mode} onChange={(e)=>setForm(f=>({...f,mode:e.target.value}))} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              <option>On-site</option><option>Hybrid</option><option>Remote</option>
            </select>
          </div>
          <div className="sm:col-span-2"><TextInput label="Required Skills (comma-separated)" value={form.skills} onChange={(v)=>setForm(f=>({...f,skills:v}))} placeholder="e.g. Java, SQL, Communication" /></div>
          <div className="sm:col-span-2"><label className="text-xs text-slate-500 mb-1 block">Job Description</label>
            <textarea value={form.description} onChange={(e)=>setForm(f=>({...f,description:e.target.value}))} rows={3} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm" />
          </div>
        </div>
        <button onClick={submit} className="mt-5 w-full rounded-xl bg-indigo-600 text-white font-semibold py-2.5 hover:bg-indigo-700">Post Job</button>
      </div>
    </Modal>
  );
}
const TextInput = ({ label, ...props }) => (
  <div><label className="text-xs text-slate-500 mb-1 block">{label}</label><input {...props} onChange={(e)=>props.onChange(e.target.value)} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm" /></div>
);

function AdminApplications({ applications, students, jobs, updateApplicationStatus }) {
  const [statusFilter, setStatusFilter] = useState("All");
  const allStatuses = ["All", ...STATUS_FLOW, "Rejected"];
  const filtered = statusFilter === "All" ? applications : applications.filter((a) => a.status === statusFilter);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Applications</h1>
        <select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)} className="rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
          {allStatuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="rounded-2xl bg-white ring-1 ring-slate-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[760px]">
          <thead>
            <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
              <th className="px-4 py-3 font-medium">Student</th><th className="px-4 py-3 font-medium">Job</th>
              <th className="px-4 py-3 font-medium">Applied</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Update</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => {
              const s = students.find((x) => x.id === a.studentId);
              const j = jobs.find((x) => x.id === a.jobId);
              return (
                <tr key={a.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-800">{s?.name}</td>
                  <td className="px-4 py-3 text-slate-600">{j?.title} <span className="text-slate-400">· {cmp(j?.companyId)?.name}</span></td>
                  <td className="px-4 py-3 text-slate-500">{a.appliedOn}</td>
                  <td className="px-4 py-3"><Badge tone={a.status==="Selected"?"success":a.status==="Rejected"?"danger":"info"}>{a.status}</Badge></td>
                  <td className="px-4 py-3">
                    <select value={a.status} onChange={(e) => updateApplicationStatus(a.id, e.target.value)} className="rounded-lg ring-1 ring-slate-200 px-2 py-1.5 text-xs">
                      {[...STATUS_FLOW, "Rejected"].map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminInterviews({ interviews, students, jobs, applications, scheduleInterview }) {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-slate-900">Interview Scheduling</h1>
        <button onClick={() => setShowForm(true)} className="rounded-lg bg-indigo-600 text-white text-sm font-semibold px-4 py-2 hover:bg-indigo-700 flex items-center gap-2">
          <Plus size={15} /> Schedule Interview
        </button>
      </div>
      <InterviewsView interviews={interviews} jobs={jobs} isAdmin students={students} />
      <ScheduleInterviewModal open={showForm} onClose={() => setShowForm(false)} students={students} jobs={jobs} applications={applications} scheduleInterview={scheduleInterview} />
    </div>
  );
}

function ScheduleInterviewModal({ open, onClose, students, jobs, applications, scheduleInterview }) {
  const blank = { studentId: students[0]?.id, jobId: jobs[0]?.id, type: "Technical", date: "2026-09-01", time: "10:00 AM", interviewer: "", location: "", round: "Round 1", status: "Scheduled", notes: "" };
  const [form, setForm] = useState(blank);
  useEffect(() => { if (open) setForm(blank); }, [open]);
  const submit = () => { if (!form.interviewer || !form.location) return; scheduleInterview(form); onClose(); };
  return (
    <Modal open={open} onClose={onClose} wide>
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-bold text-slate-900">Schedule Interview</div>
          <button onClick={onClose}><X size={20} className="text-slate-400" /></button>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div><label className="text-xs text-slate-500 mb-1 block">Student</label>
            <select value={form.studentId} onChange={(e)=>setForm(f=>({...f,studentId:e.target.value}))} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.usn})</option>)}
            </select>
          </div>
          <div><label className="text-xs text-slate-500 mb-1 block">Job</label>
            <select value={form.jobId} onChange={(e)=>setForm(f=>({...f,jobId:e.target.value}))} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {jobs.map((j) => <option key={j.id} value={j.id}>{j.title} — {cmp(j.companyId).name}</option>)}
            </select>
          </div>
          <div><label className="text-xs text-slate-500 mb-1 block">Interview Type</label>
            <select value={form.type} onChange={(e)=>setForm(f=>({...f,type:e.target.value}))} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {["Online","Offline","Technical","HR","Aptitude","Group Discussion","Final Interview"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div><label className="text-xs text-slate-500 mb-1 block">Round</label>
            <select value={form.round} onChange={(e)=>setForm(f=>({...f,round:e.target.value}))} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm">
              {["Round 1","Round 2","Final Round"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <TextInput label="Date" type="date" value={form.date} onChange={(v)=>setForm(f=>({...f,date:v}))} />
          <TextInput label="Time" value={form.time} onChange={(v)=>setForm(f=>({...f,time:v}))} placeholder="e.g. 10:00 AM" />
          <TextInput label="Interviewer" value={form.interviewer} onChange={(v)=>setForm(f=>({...f,interviewer:v}))} placeholder="e.g. Placement Panel" />
          <TextInput label="Location / Meeting Link" value={form.location} onChange={(v)=>setForm(f=>({...f,location:v}))} placeholder="e.g. Google Meet / Seminar Hall" />
          <div className="sm:col-span-2"><label className="text-xs text-slate-500 mb-1 block">Notes</label>
            <textarea value={form.notes} onChange={(e)=>setForm(f=>({...f,notes:e.target.value}))} rows={2} className="w-full rounded-lg ring-1 ring-slate-200 px-3 py-2 text-sm" />
          </div>
        </div>
        <button onClick={submit} className="mt-5 w-full rounded-xl bg-indigo-600 text-white font-semibold py-2.5 hover:bg-indigo-700">Schedule Interview</button>
      </div>
    </Modal>
  );
}
