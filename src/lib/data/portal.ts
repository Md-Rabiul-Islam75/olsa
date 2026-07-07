/**
 * Sample content for the logged-in Member Portal. Static for now — every export
 * here is a clean seam to replace with an authenticated API call in the dynamic
 * phase. All shapes are typed so the tab components stay strict-clean.
 */

export type PortalUser = {
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
  batch: string;
  memberId: string;
  house: string;
  memberSince: string;
};

export const currentUser: PortalUser = {
  firstName: "Imran",
  lastName: "Chowdhury",
  fullName: "Imran Chowdhury",
  initials: "IC",
  batch: "1998",
  memberId: "1998042",
  house: "Al-Beruni",
  memberSince: "1998",
};

/* ── Dashboard ─────────────────────────────────────────────────────────── */

export type QuickStat = {
  label: string;
  value: string;
  sub: string;
  /** show a green status dot before the value */
  dot?: boolean;
};

export const quickStats: QuickStat[] = [
  {
    label: "Membership Status",
    value: "Active",
    sub: "Verified · Life Member",
    dot: true,
  },
  { label: "Batch Connections", value: "128", sub: "From Batch 1998" },
  { label: "Events Registered", value: "6", sub: "2 upcoming" },
];

export type DashEvent = {
  title: string;
  date: string;
  cat: string;
};

export const dashboardEvents: DashEvent[] = [
  {
    title: "OLsA-NA North East Chapter Picnic 2026",
    date: "Jun 20, 2026",
    cat: "Picnic",
  },
  {
    title: "RollCall 2026 — Annual Concert Night",
    date: "Aug 14, 2026",
    cat: "Concert",
  },
];

export type Notice = {
  tag: string;
  date: string;
  body: string;
};

export const notices: Notice[] = [
  {
    tag: "Election",
    date: "Jun 15, 2026",
    body: "Nomination papers for the 2026–2028 Executive Council are now open until July 10.",
  },
  {
    tag: "Reunion",
    date: "Jun 09, 2026",
    body: "Early-bird registration for the 2027 Grand Reunion closes at the end of this month.",
  },
];

export type QuickAction = {
  glyph: string;
  title: string;
  sub: string;
  /** tab key to switch to, OR an external/internal route */
  tab?: PortalTab;
  href?: string;
};

export const quickActions: QuickAction[] = [
  {
    glyph: "⌕",
    title: "Find Batchmates",
    sub: "Search 7,500+ alumni",
    tab: "batchmates",
  },
  { glyph: "☰", title: "My Profile", sub: "View & edit details", tab: "profile" },
  {
    glyph: "✎",
    title: "Submit Article",
    sub: "Share your story",
    href: "/resources#blog",
  },
  {
    glyph: "⊞",
    title: "Browse Jobs",
    sub: "Alumni job board",
    href: "/career#jobs",
  },
];

/* ── Profile ───────────────────────────────────────────────────────────── */

export type ProfileField = {
  label: string;
  value: string;
  /** span both columns */
  wide?: boolean;
  /** cannot be edited even in edit mode */
  readonly?: boolean;
  /** render value inside a multi-line textarea when editing */
  textarea?: boolean;
};

export const profileFields: ProfileField[] = [
  { label: "First Name", value: "Imran" },
  { label: "Last Name", value: "Chowdhury" },
  { label: "Batch Year", value: "1998", readonly: true },
  { label: "School House", value: "Al-Beruni" },
  { label: "Member ID", value: "1998042", readonly: true },
  { label: "SSC Group", value: "Science" },
  { label: "Email", value: "imran.chowdhury@email.com" },
  { label: "Phone", value: "+880 1711 234567" },
  { label: "Date of Birth", value: "12 March 1982" },
  { label: "Blood Group", value: "B+" },
  {
    label: "Present Address",
    value: "House 14, Road 7, Dhanmondi, Dhaka 1205",
    wide: true,
  },
  { label: "Permanent Address", value: "Village Saturia, Manikganj", wide: true },
  { label: "Emergency Contact Name", value: "Nasrin Chowdhury" },
  { label: "Emergency Contact Phone", value: "+880 1819 998877" },
  { label: "Current Job Title", value: "Engineering Manager" },
  { label: "Employer", value: "Brain Station 23" },
  { label: "Industry", value: "Technology" },
  {
    label: "Bio / About Me",
    value:
      "Batch of '98, Al-Beruni House. Engineering manager based in Dhaka. Always happy to mentor younger Laboratorians and reconnect with old friends.",
    wide: true,
    textarea: true,
  },
  { label: "Facebook URL", value: "facebook.com/imran.chowdhury" },
  { label: "LinkedIn URL", value: "linkedin.com/in/imranchowdhury" },
];

export const visibilityOptions = ["Public", "Members Only", "Hidden"] as const;
export type Visibility = (typeof visibilityOptions)[number];

/* ── Batchmate Finder ──────────────────────────────────────────────────── */

export type DirectoryMember = {
  initials: string;
  name: string;
  batch: string;
  flag: string;
  country: string;
  role: string;
};

export const directoryMembers: DirectoryMember[] = [
  {
    initials: "MR",
    name: "Md. Rahman",
    batch: "1990",
    flag: "🇺🇸",
    country: "United States",
    role: "Software Engineer",
  },
  {
    initials: "FA",
    name: "Farhan Ahmed",
    batch: "1995",
    flag: "🇬🇧",
    country: "United Kingdom",
    role: "Business Analyst",
  },
  {
    initials: "SH",
    name: "Sakib Hassan",
    batch: "1988",
    flag: "🇨🇦",
    country: "Canada",
    role: "Medical Doctor",
  },
  {
    initials: "NI",
    name: "Nadia Islam",
    batch: "2000",
    flag: "🇧🇩",
    country: "Bangladesh",
    role: "Architect",
  },
  {
    initials: "TH",
    name: "Tariq Hossain",
    batch: "1985",
    flag: "🇦🇺",
    country: "Australia",
    role: "Professor",
  },
  {
    initials: "RU",
    name: "Rafi Uddin",
    batch: "2005",
    flag: "🇸🇪",
    country: "Sweden",
    role: "UX Designer",
  },
];

export const countryOptions = [
  "All Countries",
  "Bangladesh",
  "United States",
  "United Kingdom",
  "Canada",
] as const;

export const industryOptions = [
  "All Industries",
  "Technology",
  "Medicine",
  "Finance",
  "Academia",
] as const;

/* ── My Events ─────────────────────────────────────────────────────────── */

export type MemberEvent = {
  title: string;
  date: string;
  cat: string;
  location: string;
};

export const upcomingEvents: MemberEvent[] = [
  {
    title: "OLsA-NA North East Chapter Picnic 2026",
    date: "Jun 20, 2026",
    cat: "Picnic",
    location: "Boston, USA",
  },
  {
    title: "RollCall 2026 — Annual Concert Night",
    date: "Aug 14, 2026",
    cat: "Concert",
    location: "Dhaka, BD",
  },
];

export const pastEvents: MemberEvent[] = [
  {
    title: "Annual Reunion 2024 — Golden Evening",
    date: "Dec 27, 2024",
    cat: "Reunion",
    location: "Dhaka, BD",
  },
  {
    title: "Batch 1998 Iftar Gathering",
    date: "Mar 22, 2025",
    cat: "Gathering",
    location: "Dhaka, BD",
  },
];

/* ── My Activity ───────────────────────────────────────────────────────── */

export type ActivityCard = {
  kicker: string;
  title: string;
  meta: string;
  badge?: { label: string; tone: "success" | "gold" | "navy" };
  /** e.g. an upvote count "↑148" */
  stat?: string;
  /** poll progress bar */
  progress?: { pct: number; caption: string; choice: string };
};

export const activityCards: ActivityCard[] = [
  {
    kicker: "Submitted Articles",
    title: "Memories of the East Wing: A Batch 1998 Retrospective",
    meta: "Published Mar 14, 2026 · 1,204 views",
    badge: { label: "Published", tone: "success" },
  },
  {
    kicker: "Submitted Ideas",
    title: "Launch a mentorship program for graduating batches",
    meta: "Submitted Feb 02, 2026",
    stat: "↑148",
    badge: { label: "Open", tone: "gold" },
  },
  {
    kicker: "Polls Voted",
    title: "Where should the 2027 Grand Reunion be held?",
    meta: "58% of 412 votes",
    progress: {
      pct: 58,
      caption: "58% of 412 votes",
      choice: "Cox's Bazar",
    },
  },
  {
    kicker: "Donations Made",
    title: "BDT 5,000 — olsa.net Domain Fund",
    meta: "Jan 18, 2026 · via bKash",
    badge: { label: "Completed", tone: "navy" },
  },
];

/* ── Settings ──────────────────────────────────────────────────────────── */

export type NotificationPref = {
  key: string;
  label: string;
  sub: string;
  default: boolean;
};

export const notificationPrefs: NotificationPref[] = [
  { key: "events", label: "Events", sub: "New events and reminders", default: true },
  { key: "notices", label: "Notices", sub: "Notice board updates", default: true },
  { key: "polls", label: "Polls", sub: "New polls and results", default: false },
];

export const visibilityRadios: { value: Visibility; sub: string }[] = [
  { value: "Public", sub: "Visible to anyone on the internet" },
  { value: "Members Only", sub: "Visible to verified OLsA members" },
  { value: "Hidden", sub: "Visible only to you" },
];

/* ── Portal navigation ─────────────────────────────────────────────────── */

export type PortalTab =
  | "dashboard"
  | "profile"
  | "batchmates"
  | "events"
  | "activity"
  | "card"
  | "settings";

/** Top-bar links to the marketing site. */
export const marketingNav: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Membership", href: "/membership" },
  { label: "Activities", href: "/activities" },
  { label: "Career", href: "/career" },
  { label: "Resources", href: "/resources" },
  { label: "Donate", href: "/donate" },
];
