import { Student, Job, EligibilityResult } from "../types";

/**
 * Compares a student's profile against a job's eligibility criteria and returns
 * a fully explained result: which hard criteria passed/failed, how many required
 * skills matched, and a weighted overall match percentage.
 *
 * Weighting: Academic fit 50% · Skills fit 35% · Hard-eligibility fit 15%
 * (hard-eligibility is binary in practice — 100% only when every mandatory
 * criterion passes — but is expressed as a percentage of criteria met so the
 * gauge stays informative even for "close but not eligible" candidates.)
 */
export function computeEligibility(student: Student, job: Job): EligibilityResult {
  const cgpaPass = student.cgpa >= job.minCgpa;
  const backlogPass = student.backlogs <= job.maxBacklogs;
  const coursePass = job.courses.includes(student.course);
  const deptPass = job.departments.includes(student.department);
  const yearPass = job.gradYears.includes(student.gradYear);

  const matchedSkills = job.skills.filter((sk) =>
    student.skills.some((s) => s.toLowerCase() === sk.toLowerCase())
  );
  const skillsMatchPct = job.skills.length
    ? Math.round((matchedSkills.length / job.skills.length) * 100)
    : 100;

  const hardChecks = [cgpaPass, backlogPass, coursePass, deptPass, yearPass];
  const academicMatchPct = Math.round(
    (hardChecks.filter(Boolean).length / hardChecks.length) * 100
  );
  const eligible = cgpaPass && backlogPass && coursePass && deptPass && yearPass;
  const eligibilityMatchPct = eligible
    ? 100
    : Math.round((hardChecks.filter(Boolean).length / hardChecks.length) * 100);

  const overallMatch = Math.round(
    academicMatchPct * 0.5 + skillsMatchPct * 0.35 + eligibilityMatchPct * 0.15
  );

  return {
    eligible,
    reasons: [
      { label: "CGPA Requirement", pass: cgpaPass, detail: `Required ${job.minCgpa}+, student has ${student.cgpa}` },
      { label: "Backlog Requirement", pass: backlogPass, detail: `Max ${job.maxBacklogs} allowed, student has ${student.backlogs}` },
      { label: "Course Requirement", pass: coursePass, detail: `${job.courses.join(", ")} eligible — student is in ${student.course}` },
      { label: "Department Requirement", pass: deptPass, detail: `${job.departments.join(", ")} eligible — student is in ${student.department}` },
      { label: "Graduation Year", pass: yearPass, detail: `${job.gradYears.join(", ")} required — student graduates ${student.gradYear}` },
    ],
    matchedSkills,
    skillsMatchPct,
    academicMatchPct,
    eligibilityMatchPct,
    overallMatch,
  };
}
