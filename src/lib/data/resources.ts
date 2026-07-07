/**
 * Content for the Resources page — blog, discussion, albums, legal docs and
 * the "powered by" credits. Static seams to swap for a CMS later.
 */

import { SCHOOL, ALB_IFTAR } from "@/lib/photos";

export type FeaturedPost = {
  category: string;
  date: string;
  read: string;
  title: string;
  excerpt: string;
  author: string;
  authorInitials: string;
  cover: string;
};

export const featuredPost: FeaturedPost = {
  category: "Platform Updates",
  date: "Apr 09, 2026",
  read: "6 min read",
  title: "Everything OLsA Can Do: A Complete Feature Guide",
  excerpt:
    "From directory search and chapters to polls, the resume bank, and mentorship — a full walkthrough of every tool the platform now offers members.",
  author: "OLsA Team",
  authorInitials: "OT",
  cover: "/assets/images/postFeature.jpg",
};

export type BlogPost = {
  category: string;
  date: string;
  read: string;
  comments: number;
  author: string;
  authorInitials: string;
  title: string;
  excerpt: string;
  image?: string;
};

export const blogPosts: BlogPost[] = [
  {
    category: "Platform Updates",
    date: "Apr 03, 2026",
    read: "4 min",
    comments: 12,
    author: "OLsA Team",
    authorInitials: "OT",
    title: "OLsA Membership and Approval Lifecycle Flow",
    excerpt:
      "How registration, verification, and approval work behind the scenes — and what to expect at each step.",
    image: "/assets/images/postLifecycle.jpg",
  },
  {
    category: "Community Stories",
    date: "Mar 18, 2026",
    read: "5 min",
    comments: 34,
    author: "Imran Chowdhury",
    authorInitials: "IC",
    title: "Looking Back at the 2025 North America Picnic",
    excerpt:
      "Photos and reflections from a day that brought three generations of Laboratorians together in upstate New York.",
    image: ALB_IFTAR,
  },
  {
    category: "School Memories",
    date: "Feb 27, 2026",
    read: "3 min",
    comments: 18,
    author: "Suman Rahman",
    authorInitials: "SR",
    title: "Why আলো আরো আলো Still Guides Us",
    excerpt:
      "A short reflection on the school motto and how it shapes the spirit of the association today.",
    image: SCHOOL,
  },
];

export type Comment = {
  name: string;
  initials: string;
  batch: string;
  date: string;
  text: string;
};

export const comments: Comment[] = [
  {
    name: "Farhan Ahmed",
    initials: "FA",
    batch: "1995",
    date: "Apr 10, 2026",
    text: "This is incredibly helpful — I had no idea the resume bank existed. Sharing with my whole batch group.",
  },
  {
    name: "Nadia Islam",
    initials: "NI",
    batch: "2000",
    date: "Apr 11, 2026",
    text: "Could we get a short video walkthrough of the directory search filters? Would love to see it in action.",
  },
  {
    name: "Sakib Hassan",
    initials: "SH",
    batch: "1988",
    date: "Apr 12, 2026",
    text: "Proud to see how far the platform has come. Great work by the whole team.",
  },
];

export type ResourceAlbum = {
  title: string;
  date: string;
  count: number;
  cover: string;
  href: string;
};

export const albums: ResourceAlbum[] = [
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

export type LegalDoc = {
  icon: string;
  title: string;
  desc: string;
  updated: string;
  href: string;
};

export const legalDocs: LegalDoc[] = [
  {
    icon: "§",
    title: "Terms & Conditions",
    desc: "The rules of membership and acceptable use of the OLsA platform and directory.",
    updated: "Jan 2026",
    href: "#",
  },
  {
    icon: "🔒",
    title: "Privacy Policy",
    desc: "What data we collect, why we collect it, and the strict limits on how it is used.",
    updated: "Jan 2026",
    href: "#",
  },
  {
    icon: "🗑",
    title: "User Data Deletion",
    desc: "How to request deletion of your account and personal data, and what happens when you do.",
    updated: "Jan 2026",
    href: "/data-deletion",
  },
];

export type Credit = { glyph: string; role: string; note: string };

export const credits: Credit[] = [
  {
    glyph: "⌨",
    role: "Platform & Engineering",
    note: "Volunteer alumni developers",
  },
  {
    glyph: "✎",
    role: "Design & Content",
    note: "Volunteer alumni designers & writers",
  },
  {
    glyph: "✓",
    role: "Directory & Verification",
    note: "Executive Committee & chapter admins",
  },
];

export const contributorSkills = [
  "Engineering",
  "Design",
  "Writing",
  "Community",
] as const;
