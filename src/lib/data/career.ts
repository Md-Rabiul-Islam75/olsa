/**
 * Content for the Career page — jobs, resume-bank candidates and mentors.
 * Static seams to swap for an API when the network goes live.
 */

export const careerStats = [
  { value: "120+", label: "Open roles" },
  { value: "15+", label: "Industries" },
  { value: "80+", label: "Active mentors" },
  { value: "2,300+", label: "Resumes in the bank" },
] as const;

export type JobCategory = "Engineering" | "Product" | "Finance" | "Medicine";
export type JobType = "Full-time" | "Contract" | "Internship";

export type Job = {
  title: string;
  company: string;
  category: JobCategory;
  type: JobType;
  location: string;
  poster: string;
  posterInitials: string;
  posted: string;
  logo: string;
  logoColor: string;
};

export const jobs: Job[] = [
  {
    title: "Senior Backend Engineer",
    company: "Brain Station 23",
    category: "Engineering",
    type: "Full-time",
    location: "Dhaka / Remote",
    poster: "Rahim K.",
    posterInitials: "RK",
    posted: "2d ago",
    logo: "B",
    logoColor: "bg-navy",
  },
  {
    title: "Product Manager, Fintech",
    company: "bKash",
    category: "Product",
    type: "Full-time",
    location: "Dhaka",
    poster: "Tareq B.",
    posterInitials: "TB",
    posted: "4d ago",
    logo: "b",
    logoColor: "bg-[#E2136E]",
  },
  {
    title: "Investment Analyst",
    company: "IDLC Finance",
    category: "Finance",
    type: "Full-time",
    location: "Dhaka",
    poster: "Sayedur R.",
    posterInitials: "SR",
    posted: "1w ago",
    logo: "I",
    logoColor: "bg-[#1f6f54]",
  },
  {
    title: "Resident Physician",
    company: "Square Hospital",
    category: "Medicine",
    type: "Full-time",
    location: "Dhaka",
    poster: "Ayesha H.",
    posterInitials: "AH",
    posted: "5d ago",
    logo: "S",
    logoColor: "bg-[#C0392B]",
  },
  {
    title: "Frontend Engineer (React)",
    company: "Pathao",
    category: "Engineering",
    type: "Contract",
    location: "Remote",
    poster: "Mahir S.",
    posterInitials: "MS",
    posted: "3d ago",
    logo: "P",
    logoColor: "bg-[#E63946]",
  },
  {
    title: "Data Science Intern",
    company: "Tiger IT",
    category: "Engineering",
    type: "Internship",
    location: "Dhaka",
    poster: "Tanvir H.",
    posterInitials: "TH",
    posted: "1w ago",
    logo: "T",
    logoColor: "bg-[#E67E22]",
  },
];

export type JobFilter = { label: string; count: number };

export const jobFilters: JobFilter[] = [
  { label: "All", count: 6 },
  { label: "Engineering", count: 3 },
  { label: "Product", count: 1 },
  { label: "Finance", count: 1 },
  { label: "Medicine", count: 1 },
];

export type ResumeStep = { num: string; title: string; desc: string };

export const resumeSteps: ResumeStep[] = [
  {
    num: "1",
    title: "Members upload once",
    desc: "Add your resume, skills, and field to your profile — kept current, used everywhere.",
  },
  {
    num: "2",
    title: "Recruiters search privately",
    desc: "Verified alumni recruiters filter by skill, batch, and location without seeing contact details.",
  },
  {
    num: "3",
    title: "You control introductions",
    desc: "An intro request reaches you first; your details are shared only when you accept.",
  },
];

export type Candidate = {
  role: string;
  batch: string;
  exp: string;
  location: string;
  skills: string[];
};

export const candidates: Candidate[] = [
  {
    role: "Full-Stack Engineer",
    batch: "2008",
    exp: "7 yrs",
    location: "Dhaka",
    skills: ["React", "Node.js", "AWS"],
  },
  {
    role: "Financial Analyst",
    batch: "2012",
    exp: "4 yrs",
    location: "Singapore",
    skills: ["Valuation", "Excel", "SQL"],
  },
  {
    role: "UX Designer",
    batch: "2015",
    exp: "3 yrs",
    location: "Remote",
    skills: ["Figma", "Research", "Prototyping"],
  },
];

export type Mentor = {
  name: string;
  initials: string;
  batch: string;
  role: string;
  field: string;
  status: "open" | "waitlist";
};

export const mentors: Mentor[] = [
  {
    name: "Mosaddeque A. Siddiqui",
    initials: "MS",
    batch: "1969",
    role: "Civil servant, retired Secretary — public policy & leadership.",
    field: "Public Policy",
    status: "open",
  },
  {
    name: "Aneek R Haque",
    initials: "AH",
    batch: "1990",
    role: "Tech founder & engineering leader — startups and scaling teams.",
    field: "Technology",
    status: "open",
  },
  {
    name: "Waqar A. Chowdhury",
    initials: "WC",
    batch: "1982",
    role: "Investment banker — finance, markets, and MBA admissions.",
    field: "Finance",
    status: "waitlist",
  },
  {
    name: "Tanvir Hydar Pavel",
    initials: "TP",
    batch: "1995",
    role: "Consultant physician — medical careers and residency abroad.",
    field: "Medicine",
    status: "open",
  },
];
