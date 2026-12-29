// Single source of truth for the coaches at Chilliwack Jiu Jitsu.
//
// - `coachRoster` is the public coach list, in display order. It feeds the
//   stacked CoachList on the homepage ("Meet the coaches") and on /about.
// - `coaches` holds the long-form profiles, each with a /coaches/<slug> page
//   and a large CoachProfile card; its roster row links to that page.
//
// No belt ranks or competitive stats are published for CJJ's coaches, so the
// `credentials` and `record` blocks are intentionally empty — never invent them.

export interface CoachCredential {
  years: string;
  discipline: string;
}

export interface CoachRecord {
  label: string;
  value: string;
}

/** A milestone photo from a coach's career, shown on their profile page. */
export interface CoachMoment {
  src: string;
  alt: string;
  /** Headline for the moment, e.g. "First Fight — First Win". */
  title: string;
  /** Year or era label shown beside the title. */
  year: string;
  caption: string;
  width: number;
  height: number;
}

export interface CoachProfileData {
  /** URL slug — /coaches/<slug>. */
  slug: string;
  /** Full display name for headings. */
  displayName: string;
  /** e.g. "Brazilian Jiu-Jitsu Coach". */
  role: string;
  bio: string;
  credentials: CoachCredential[];
  record: CoachRecord[];
  /** Path under /public, or undefined for the placeholder tile. */
  photo?: string;
  photoAlt?: string;
  /** Intrinsic pixel size of `photo`, so the browser can reserve space. */
  photoWidth?: number;
  photoHeight?: number;
  /** Milestone photos, oldest first. Rendered on /coaches/<slug>. */
  archive?: CoachMoment[];
}

export interface CoachPhoto {
  /** Path under /public. */
  src: string;
  alt: string;
  /** Intrinsic pixel size, so the browser can reserve space. */
  width: number;
  height: number;
}

/** One row in the public coach list. */
export interface Coach {
  /** Name as shown in the list, e.g. "Tony Medd". */
  name: string;
  /** Disciplines they teach, e.g. "Brazilian Jiu-Jitsu". */
  role: string;
  /** Short bio. Omit until real copy exists — never ship placeholder text. */
  bio?: string;
  /** Omit to show the "Photo coming soon" tile. */
  photo?: CoachPhoto;
  /** Slug of their /coaches/<slug> profile page, if they have one. */
  profileSlug?: string;
}

const tony: CoachProfileData = {
  slug: "tony-medd",
  displayName: "Tony Medd",
  role: "Brazilian Jiu-Jitsu Coach",
  bio: "Tony started Brazilian Jiu-Jitsu at 40, looking to lose weight and ease years of back pain — and was hooked within a month. Since then he has trained with top practitioners across South Africa, the United States, Europe and Canada. He coaches beginners and experienced students alike, focused on steady, sustainable progress in a supportive, pressure-free environment.",
  credentials: [],
  record: [],
  photo: "/images/coach-tony.jpg",
  photoAlt: "Tony Medd, Brazilian Jiu-Jitsu coach at Chilliwack Jiu Jitsu",
  photoWidth: 1600,
  photoHeight: 1808,
};

const gerald: CoachProfileData = {
  slug: "gerald-uy",
  displayName: "Gerald Uy",
  role: "Brazilian Jiu-Jitsu Coach",
  bio: "Gerald found Brazilian Jiu-Jitsu in the Philippines nearly ten years ago, competed and medaled locally, and co-founded an academy for kids and younger students. After moving to Canada, BJJ gave him friendship and a real sense of belonging. For Gerald, jiu-jitsu is far more than self-defense — it is a way to build confidence, discipline and community.",
  credentials: [],
  record: [],
  photo: "/images/coach-gerald.jpg",
  photoAlt: "Gerald Uy, Brazilian Jiu-Jitsu coach at Chilliwack Jiu Jitsu",
  photoWidth: 2002,
  photoHeight: 2002,
};

const mitch: CoachProfileData = {
  slug: "mitch-dodorico",
  displayName: "Mitch D'Odorico",
  role: "Muay Thai Coach",
  bio: 'Mitch came up through charity boxing events before moving into Muay Thai, where he built a 2–1 amateur record training under Jason "Iron Man" Fenton. He coaches striking for every level, with an emphasis on technique, discipline and character.',
  credentials: [],
  record: [],
  photo: "/images/coach-mitch.jpg",
  photoAlt: "Mitch D'Odorico, Muay Thai coach at Chilliwack Jiu Jitsu",
  photoWidth: 1286,
  photoHeight: 1286,
};

const jj: CoachProfileData = {
  slug: "joseph-warren-jr",
  displayName: 'Joseph "JJ" Warren Jr.',
  role: "Boxing Coach",
  bio: "Joseph is an amateur boxer with over eight years in the sport and a game built on fundamentals rather than flash. He holds a 1–1 record, has several exhibition bouts to his name, and has competed for the Bronze Gloves championship. In the ring he relies on footwork, clean technique and high-volume output — staying mobile, working angles, and breaking opponents down with pace and precision. He trains under boxing coach Stephen Sanderson at Zen Martial Arts in Chilliwack.",
  credentials: [],
  record: [],
  photo: "/images/coach-jj.webp",
  photoAlt: 'Joseph "JJ" Warren Jr., boxing coach at Chilliwack Jiu Jitsu',
  photoWidth: 1080,
  photoHeight: 1350,
};

/** Coaches with a full profile page at /coaches/<slug>. */
export const coaches: CoachProfileData[] = [tony, gerald, mitch, jj];

/** Everyone on the public coach list, in display order. */
export const coachRoster: Coach[] = coaches.map((c) => ({
  name: c.displayName,
  role: c.role,
  bio: c.bio,
  photo: {
    src: c.photo!,
    alt: c.photoAlt!,
    width: c.photoWidth!,
    height: c.photoHeight!,
  },
  profileSlug: c.slug,
}));

export function getCoachBySlug(slug: string): CoachProfileData | undefined {
  return coaches.find((c) => c.slug === slug);
}
