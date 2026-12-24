// Single source of truth for Chilliwack Jiu Jitsu's programs: the homepage
// cards (short copy), the /programs cards (longer copy), the header/footer
// program links and the /programs/<slug> pages. CJJ runs two live disciplines
// plus a "coming soon" private-training offering.

export type ProgramSlug = "bjj" | "muay-thai-kickboxing" | "private-training";

export interface ProgramDef {
  slug: ProgramSlug;
  name: string;
  /** Card copy for the homepage. */
  short: string;
  /** Card copy for the /programs page. */
  description: string;
  /** Link text on cards, e.g. "Explore BJJ". */
  cta: string;
}

export interface Program extends ProgramDef {
  href: string;
}

// Display order everywhere.
const programDefs: ProgramDef[] = [
  {
    slug: "bjj",
    name: "Brazilian Jiu-Jitsu",
    short:
      "Gi and no-gi grappling for adults and kids — beginner and advanced, where technique beats strength.",
    description:
      "Gi and no-gi Brazilian Jiu-Jitsu for adults, beginner through advanced, plus Kids BJJ for ages 5–7 and 8–14. Technique over strength, for every body.",
    cta: "Explore Jiu-Jitsu",
  },
  {
    slug: "muay-thai-kickboxing",
    name: "Muay Thai & Kickboxing",
    short:
      "The art of eight limbs — punches, elbows, knees and kicks for adults 16+, all levels.",
    description:
      "Muay Thai and kickboxing for adults 16+. The art of eight limbs — fists, elbows, knees and shins — taught at all levels and the perfect striking complement to your grappling.",
    cta: "Explore Muay Thai",
  },
  {
    slug: "private-training",
    name: "Private Training",
    short: "One-on-one coaching tailored to your goals — coming soon.",
    description:
      "Private, one-on-one Jiu-Jitsu coaching tailored to your goals, whatever your experience. Launching soon — ask a coach to be first on the list.",
    cta: "Learn more",
  },
];

export const programs: Program[] = programDefs.map((def) => ({
  ...def,
  href: `/programs/${def.slug}`,
}));

export const getProgram = (slug: string) =>
  programs.find((p) => p.slug === slug);
