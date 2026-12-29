import type { ProgramSlug } from "../lib/programs";

// Page content for /programs/<slug>. Written from Chilliwack Jiu Jitsu's live
// program pages (/jiu-jitsu and /copy-of-jiu-jitsu). Private Training has no
// entry here — it renders the ComingSoon component from its own page.

export type SectionBg = "ink" | "soft" | "paper";
export type StripeColor = "gold" | "steel";

interface SectionBase {
  heading: string;
  bg: SectionBg;
  stripe: StripeColor;
}

export interface ExplainerSection extends SectionBase {
  type: "explainer";
  intro?: string;
  cards?: { title: string; text: string }[];
  /** Small muted note under the cards. */
  note?: string;
}

export interface FaqSection extends SectionBase {
  type: "faq";
  items: { q: string; a: string }[];
}

export type ProgramPageSection = ExplainerSection | FaqSection;

export interface ProgramPage {
  title: string;
  description: string;
  h1: string;
  heroStripe: StripeColor;
  lede: string;
  ctaLabel: string;
  sections: ProgramPageSection[];
  closing: { heading: string; text: string };
}

export const programPages: Partial<Record<ProgramSlug, ProgramPage>> = {
  bjj: {
    title:
      "Brazilian Jiu-Jitsu Classes in Chilliwack, BC — Chilliwack Jiu Jitsu",
    description:
      "Gi and no-gi Brazilian Jiu-Jitsu in Chilliwack, BC. Beginner and advanced adult classes plus Kids BJJ for ages 5–14. Technique over strength. Book a free class.",
    h1: "Brazilian Jiu-Jitsu in Chilliwack, BC",
    heroStripe: "steel",
    lede: "Where technique beats strength. Gi and no-gi grappling that lets a smaller, smarter person control a larger one — for adults at every level, plus kids.",
    ctaLabel: "Book your free class",
    sections: [
      {
        type: "explainer",
        heading: "What is Brazilian Jiu-Jitsu?",
        bg: "ink",
        stripe: "gold",
        intro:
          "Brazilian Jiu-Jitsu is a grappling and ground-fighting art built on leverage and control rather than size and strength. It is one of the most practical self-defense systems there is — and, for most members, one of the most addictive workouts they have ever found. We train both the gi and no-gi games.",
        cards: [
          {
            title: "Gi",
            text: "Trained in the traditional kimono. The fabric gives you grips to control, sweep and submit — the classical side of the art.",
          },
          {
            title: "No-Gi",
            text: "Trained in shorts and a rashguard. Faster-paced and closer to wrestling and MMA grappling, with more scrambles and pace.",
          },
          {
            title: "Beginner",
            text: "For anyone from no experience up to roughly two years on the mats. This is where every new student starts.",
          },
          {
            title: "Advanced",
            text: "For students with two or more years of training, sparring, or competition experience who want to go deeper.",
          },
        ],
      },
      {
        type: "explainer",
        heading: "Why train jiu-jitsu?",
        bg: "paper",
        stripe: "gold",
        cards: [
          {
            title: "Real self-defense",
            text: "Learn to protect yourself and the people you love with skills that work against a bigger, stronger opponent.",
          },
          {
            title: "Strength & conditioning",
            text: "Build strength, endurance and flexibility without ever touching a machine — it is all functional movement.",
          },
          {
            title: "Confidence",
            text: "Solving problems under pressure on the mat carries straight over into how you carry yourself off it.",
          },
          {
            title: "Stress relief",
            text: "An hour of rolling is the best way we know to leave the day's stress at the door.",
          },
          {
            title: "Community",
            text: "Train alongside a supportive crew of partners who want to see you improve as much as they want to improve themselves.",
          },
        ],
      },
      {
        type: "explainer",
        heading: "Kids Jiu-Jitsu",
        bg: "soft",
        stripe: "steel",
        intro:
          "Kids classes run in two age groups and teach break falls, rolls, takedowns, positioning and submissions — with as much focus on discipline and fun as on technique.",
        cards: [
          {
            title: "Ages 5–7",
            text: "Foundational movement and the building blocks of grappling, taught through games that build coordination and focus.",
          },
          {
            title: "Ages 8–14",
            text: "Progression into more advanced technique and supervised sparring, building confidence, respect and problem-solving.",
          },
        ],
        note: "Kids jiu-jitsu builds discipline, focus, confidence, respect, teamwork, problem-solving, fitness, coordination and genuine self-defense skills.",
      },
      {
        type: "explainer",
        heading: "What to bring",
        bg: "ink",
        stripe: "gold",
        intro:
          "For your free class you only need comfortable gym clothes — we will sort the rest out once you know you are sticking with it.",
        cards: [
          {
            title: "Gi classes",
            text: "A gi with a belt is required after your first month. Members on a one-year plan receive a free gi set.",
          },
          {
            title: "No-gi classes",
            text: "A rashguard. Finger tape and a mouthguard are strongly recommended.",
          },
        ],
      },
      {
        type: "faq",
        heading: "Jiu-jitsu questions",
        bg: "paper",
        stripe: "gold",
        items: [
          {
            q: "Do I need any experience to start?",
            a: "No. Beginner classes assume zero experience — all you need is a willingness to learn. Most members had never trained before their first class.",
          },
          {
            q: "Will I have to spar on day one?",
            a: "No. Live rolling is part of training, but it is introduced gradually and is never forced on a brand-new student.",
          },
          {
            q: "Do I need to buy a gi before I start?",
            a: "No. Come in comfortable gym clothes for your free class. A gi is only required after your first month of gi classes, and a one-year membership includes a free gi set.",
          },
        ],
      },
    ],
    closing: {
      heading: "Try jiu-jitsu with a free class",
      text: "No gear, no experience required — just show up and roll.",
    },
  },

  "muay-thai-kickboxing": {
    title:
      "Muay Thai & Kickboxing Classes in Chilliwack, BC — Chilliwack Jiu Jitsu",
    description:
      "Muay Thai and kickboxing in Chilliwack, BC for adults 16+. The art of eight limbs — fists, elbows, knees and shins — for all levels. Gloves lent for your free class.",
    h1: "Muay Thai & kickboxing in Chilliwack, BC",
    heroStripe: "gold",
    lede: "Master the art of eight limbs. Striking for adults 16 and up, at every level — the perfect complement to your grappling, or a complete workout on its own.",
    ctaLabel: "Book your free class",
    sections: [
      {
        type: "explainer",
        heading: "What is Muay Thai?",
        bg: "ink",
        stripe: "steel",
        intro:
          'Muay Thai is a stand-up combat sport known as "the art of eight limbs" because it strikes with fists, elbows, knees and shins. Unlike boxing, it is not limited to punching — and its clinch adds a form of stand-up grappling for controlling posture and striking at close range.',
      },
      {
        type: "explainer",
        heading: "Why train Muay Thai?",
        bg: "paper",
        stripe: "gold",
        cards: [
          {
            title: "Conditioning",
            text: "One of the most complete cardio and strength workouts in combat sports.",
          },
          {
            title: "Stand-up self-defense",
            text: "Practical striking for the situations that start, and stay, on your feet.",
          },
          {
            title: "Mental toughness",
            text: "Learn to stay calm, composed and sharp under real pressure.",
          },
          {
            title: "The striking piece",
            text: "Fills the standing gap for jiu-jitsu players and rounds out a complete martial artist.",
          },
        ],
      },
      {
        type: "explainer",
        heading: "Coming for your free class?",
        bg: "soft",
        stripe: "steel",
        intro:
          "You do not need your own gear to try a class. We lend out spare gloves, so just bring workout clothes and a bottle of water.",
      },
      {
        type: "explainer",
        heading: "What to bring",
        bg: "ink",
        stripe: "gold",
        cards: [
          {
            title: "Required",
            text: "Muay Thai gloves, hand wraps for wrist and hand support, and a water bottle.",
          },
          {
            title: "Later, for sparring",
            text: "Shin guards and a mouthguard are recommended once you progress to sparring.",
          },
        ],
      },
      {
        type: "faq",
        heading: "Muay Thai questions",
        bg: "paper",
        stripe: "gold",
        items: [
          {
            q: "Is this suitable for total beginners?",
            a: "Yes. Classes are open to all levels and technique is broken down at a pace beginners can follow.",
          },
          {
            q: "Do I need gloves for my first class?",
            a: "No. We lend gloves for your free class — just bring workout clothes and water. We will point you toward your own gloves and wraps once you decide to continue.",
          },
          {
            q: "Is there an age requirement?",
            a: "Muay Thai is for adults 16 and up.",
          },
        ],
      },
    ],
    closing: {
      heading: "Try Muay Thai with a free class",
      text: "Gloves provided, all levels welcome — just bring water.",
    },
  },

  boxing: {
    title: "Boxing Classes in Chilliwack, BC — Chilliwack Jiu Jitsu",
    description:
      "Boxing classes in Chilliwack, BC at Chilliwack Jiu Jitsu. Footwork, head movement and clean punching, built on fundamentals. New students get one free class.",
    h1: "Boxing in Chilliwack, BC",
    heroStripe: "steel",
    lede: "Fundamentals over flash. Learn to move, to defend, and to punch with clean technique — for fitness, for confidence, or for the ring.",
    ctaLabel: "Book your free class",
    sections: [
      {
        type: "explainer",
        heading: "What is boxing?",
        bg: "ink",
        stripe: "gold",
        intro:
          "Boxing is stand-up striking with the hands only. That narrow focus is what makes it so deep: footwork, distance, timing and defence matter as much as the punches themselves.",
      },
      {
        type: "explainer",
        heading: "Why train boxing?",
        bg: "paper",
        stripe: "gold",
        cards: [
          {
            title: "Footwork",
            text: "Stay mobile, work angles, and be in the right place to land or leave.",
          },
          {
            title: "Clean technique",
            text: "Stance, guard and the core punches, done properly before they are done fast.",
          },
          {
            title: "Conditioning",
            text: "Round after round of work that builds your cardio and your composure.",
          },
          {
            title: "Better hands",
            text: "Sharper punches and defence carry straight over to Muay Thai and kickboxing.",
          },
        ],
      },
      {
        type: "faq",
        heading: "Boxing questions",
        bg: "soft",
        stripe: "steel",
        items: [
          {
            q: "Can I start with no experience?",
            a: "Yes. Complete beginners are welcome — your coach will start you with the fundamentals.",
          },
          {
            q: "What should I bring to my first class?",
            a: "Comfortable gym clothes and a bottle of water. Call or text +1 (604) 354-5301 if you have any questions about gloves or wraps.",
          },
          {
            q: "Who teaches boxing?",
            a: 'Joseph "JJ" Warren Jr., an amateur boxer with over eight years in the sport.',
          },
          {
            q: "When are boxing classes?",
            a: "Current class times are on our Zen Planner calendar, linked from the schedule page.",
          },
        ],
      },
    ],
    closing: {
      heading: "Try boxing with a free class",
      text: "No experience needed — just show up.",
    },
  },
};
