/**
 * Central site configuration — navigation, social links, footer columns.
 * Every page and the header/footer read from here so links stay consistent.
 * When the site goes dynamic, this is the natural seam to fetch from a CMS.
 */

export const site = {
  name: "OLsA",
  fullName: "Old Laboratorians Association",
  school: "Government Laboratory High School, Dhaka",
  established: 1961,
  motto: "আলো আরও আলো",
  mottoEn: "Light, ever more light",
  email: "info@laboratorians.net",
  pageViews: "10,494+",
  youtube: "https://www.youtube.com/",
};

export type NavLink = { label: string; href: string };
export type NavItem = {
  label: string;
  href: string;
  links?: NavLink[];
};

/** Primary navigation with mega-menu dropdowns (recovered from the original). */
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    links: [
      { label: "Our Story", href: "/about#our-story" },
      { label: "Headmasters", href: "/about#headmasters" },
      { label: "Mission & Values", href: "/about#mission" },
      { label: "Executive Council", href: "/about#executive" },
      { label: "Advisory Council", href: "/about#advisory" },
      { label: "Constitution", href: "/constitution" },
    ],
  },
  {
    label: "Membership",
    href: "/membership",
    links: [
      { label: "Join OLsA", href: "/join" },
      { label: "Check Status", href: "/membership#status" },
      { label: "Reinstatement", href: "/membership#reinstatement" },
      { label: "Chapters", href: "/membership#chapters" },
    ],
  },
  {
    label: "Activities",
    href: "/activities",
    links: [
      { label: "Events", href: "/activities#events" },
      { label: "Notice Board", href: "/activities#notices" },
      { label: "Polls", href: "/activities#polls" },
      { label: "Idea Bank", href: "/activities#ideas" },
      { label: "Fundraisers", href: "/activities#fundraisers" },
      { label: "Photo Albums", href: "/albums" },
    ],
  },
  {
    label: "Career",
    href: "/career",
    links: [
      { label: "Jobs", href: "/career#jobs" },
      { label: "Resume Bank", href: "/career#resume" },
      { label: "Mentorship", href: "/career#mentorship" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    links: [
      { label: "Blog", href: "/resources#blog" },
      { label: "Albums", href: "/albums" },
      { label: "Contact Us", href: "/resources#contact" },
      { label: "Terms & Privacy", href: "/resources#legal" },
      { label: "Powered By", href: "/resources#powered" },
    ],
  },
  { label: "Donate", href: "/donate" },
];

export type Social = { name: string; glyph: string; href: string };
export const socials: Social[] = [
  { name: "Facebook", glyph: "f", href: "#" },
  { name: "YouTube", glyph: "▶", href: "#" },
  { name: "LinkedIn", glyph: "in", href: "#" },
  { name: "Twitter", glyph: "𝕏", href: "#" },
  { name: "Instagram", glyph: "◉", href: "#" },
];

export type FooterCol = { title: string; links: NavLink[] };
export const footerCols: FooterCol[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About OLsA", href: "/about" },
      { label: "Membership", href: "/membership" },
      { label: "Activities", href: "/activities" },
      { label: "Photo Albums", href: "/albums" },
      { label: "Donate", href: "/donate" },
    ],
  },
  {
    title: "Member Services",
    links: [
      { label: "Join OLsA", href: "/join" },
      { label: "Login", href: "/login" },
      { label: "Member Portal", href: "/portal" },
      { label: "Career Network", href: "/career" },
      { label: "Reinstatement", href: "/membership#reinstatement" },
    ],
  },
  {
    title: "Legal & Contact",
    links: [
      { label: "Constitution", href: "/constitution" },
      { label: "Terms & Conditions", href: "/resources#legal" },
      { label: "Privacy Policy", href: "/resources#legal" },
      { label: "User Data Deletion", href: "/data-deletion" },
      { label: "Contact Us", href: "/resources#contact" },
    ],
  },
];
