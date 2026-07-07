/**
 * Sample content for the homepage. Static for now — every array here is a
 * clean seam to replace with a CMS / API call in the dynamic phase.
 */

export const heroStats = [
  { count: 7500, suffix: "+", label: "Registered Alumni" },
  { count: 65, suffix: "", label: "Years of Legacy" },
  { count: 15, suffix: "", label: "Countries" },
  { count: 42, suffix: "", label: "Batch Chapters" },
];

export type Album = {
  title: string;
  date: string;
  count: number;
  cover?: string;
  href: string;
};

export const albums: Album[] = [
  {
    title: "OLsA Sports Carnival",
    date: "Dec 2025",
    count: 128,
    cover: "/assets/images/albSports.jpg",
    href: "/albums#a=0",
  },
  {
    title: "MoU Signing Ceremony, OLsA Privilege Card",
    date: "Aug 2025",
    count: 86,
    cover: "/assets/images/albMou.jpg",
    href: "/albums#a=1",
  },
  {
    title: "OLsA Iftar 2025",
    date: "Mar 2025",
    count: 64,
    cover: "/assets/images/albIftar.jpg",
    href: "/albums#a=2",
  },
  {
    title: "OLsA Extraordinary General Meeting 2025",
    date: "Feb 2025",
    count: 42,
    cover: "/assets/images/albEgm.jpg",
    href: "/albums#a=3",
  },
];

export type Member = {
  initials: string;
  name: string;
  flag: string;
  country: string;
  industry: string;
  batch: string;
};

export const members: Member[] = [
  {
    initials: "MR",
    name: "Md. Rahman",
    flag: "🇺🇸",
    country: "United States",
    industry: "Software Engineer",
    batch: "1990",
  },
  {
    initials: "FA",
    name: "Farhan Ahmed",
    flag: "🇬🇧",
    country: "United Kingdom",
    industry: "Business Analyst",
    batch: "1995",
  },
  {
    initials: "SH",
    name: "Sakib Hassan",
    flag: "🇨🇦",
    country: "Canada",
    industry: "Medical Doctor",
    batch: "1988",
  },
];

export const events = [
  {
    title: "OLsA-NA North East Chapter Picnic 2026",
    date: "Jun 20, 2026",
    cat: "Picnic",
    tag: "Registration Open",
  },
  {
    title: "RollCall 2026 — Annual Concert Night",
    date: "Aug 14, 2026",
    cat: "Concert",
    tag: "Featured",
  },
];

export type Post = {
  cat: string;
  date: string;
  views: string;
  title: string;
  excerpt: string;
  author: string;
  authorInitials: string;
  image?: string;
};

export const posts: Post[] = [
  {
    cat: "Platform Updates",
    date: "Apr 09, 2026",
    views: "1,204",
    title: "Everything OLsA Can Do: A Complete Feature Guide",
    excerpt:
      "From directory search and chapters to polls, the resume bank, and mentorship — a full walkthrough of every tool the platform now offers members.",
    author: "OLsA Team",
    authorInitials: "OT",
    image: "/assets/images/postFeature.jpg",
  },
  {
    cat: "Platform Updates",
    date: "Apr 03, 2026",
    views: "842",
    title: "OLsA Membership and Approval Lifecycle Flow",
    excerpt:
      "How registration, verification, and approval work behind the scenes — and what to expect at each step.",
    author: "OLsA Team",
    authorInitials: "OT",
    image: "/assets/images/postLifecycle.jpg",
  },
];

export type Video = {
  title: string;
  views?: string;
  dur?: string;
  href: string;
  thumb: string;
};

export const featuredVideo: Video = {
  title: "OLsA RollCall 2025 — Highlights",
  views: "12K views",
  href: "https://www.youtube.com/",
  thumb: "/assets/images/ytFeatured.jpg",
};

export const moreVideos: Video[] = [
  {
    title: "RollCall Concert Night — Full Show",
    views: "8.4K views",
    dur: "1:42:10",
    href: "https://www.youtube.com/",
    thumb: "/assets/images/ytRollCall.jpg",
  },
  {
    title: "Parvez Bhai — A Tribute",
    views: "3.1K views",
    dur: "6:24",
    href: "https://www.youtube.com/",
    thumb: "/assets/images/ytParvez.jpg",
  },
  {
    title: "Warsite Reunion Documentary",
    views: "5.7K views",
    dur: "22:08",
    href: "https://www.youtube.com/",
    thumb: "/assets/images/ytWarsite.jpg",
  },
];

export const joinSteps = [
  {
    num: "01",
    title: "Register",
    desc: "Create your profile with your batch year — it takes about three minutes.",
  },
  {
    num: "02",
    title: "Get Verified",
    desc: "An admin confirms you're a genuine Laboratorian, usually within 1–3 days.",
  },
  {
    num: "03",
    title: "Connect",
    desc: "Unlock the full directory, your batch network, chapters and every reunion.",
  },
];
