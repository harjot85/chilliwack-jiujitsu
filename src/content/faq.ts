// General FAQ for /faq, written from Chilliwack Jiu Jitsu's live FAQ page.
// The same list feeds the visible accordion and the FAQPage JSON-LD, so edit
// it here only.

export interface FaqItem {
  q: string;
  a: string;
}

export const faqItems: FaqItem[] = [
  {
    q: "What is jiu-jitsu?",
    a: "Jiu-jitsu is a grappling and ground-fighting art that uses technique, leverage and position — rather than size and strength — to control and submit an opponent. Think of it as physical chess, but way more fun.",
  },
  {
    q: "What is Muay Thai?",
    a: 'Muay Thai is a stand-up combat sport that strikes with fists, elbows, knees and shins. Unlike boxing, it is not limited to punching, which is why it is called "the art of eight limbs."',
  },
  {
    q: "I've never done martial arts before. Can I still train?",
    a: "Absolutely. Our beginner classes require no experience at all — just a willingness to learn. Most of our members started exactly where you are now.",
  },
  {
    q: "I'm not as young as I used to be. Can I still train?",
    a: "Yes. Jiu-jitsu is for all ages, and we have trained plenty of people who started later in life. You set your own pace.",
  },
  {
    q: "What programs do you have?",
    a: "Brazilian Jiu-Jitsu (gi and no-gi) for beginner and advanced adults, adult Muay Thai for ages 16+, boxing, and kids' jiu-jitsu classes for ages 5–7 and 8–14. Classes run Monday to Friday.",
  },
  {
    q: "What gear do I need for class?",
    a: "For your free class, just bring comfortable gym clothes. After that: no-gi needs a rashguard (a mouthguard is recommended); gi classes need a gi with a belt after your first month (the belt is free with a one-year membership); and Muay Thai needs gloves and hand wraps.",
  },
  {
    q: "Can I try a class before committing?",
    a: "Yes. New students get one free class so you can see if it fits before signing up.",
  },
  {
    q: "Is there a new member offer?",
    a: "Yes. Your first month is $50, and it comes with a 30-day money-back guarantee. If you don't find value in your first month of training, you get your money back.",
  },
  {
    q: "How do I sign up?",
    a: "Visit us at 45844 Yale Rd, Unit #1, Chilliwack, BC, call or text +1 (604) 354-5301, or sign up online through our member portal.",
  },
  {
    q: "Can I pause or cancel my membership?",
    a: "Yes. Month-to-month memberships require 30 days' notice and one-year memberships require 60 days' notice. Send your notice by email to info@chilliwackjiujitsu.ca.",
  },
  {
    q: "Is there parking?",
    a: "Yes — there is free parking available all around the gym.",
  },
  {
    q: "Where is Chilliwack Jiu Jitsu located?",
    a: "45844 Yale Rd, Unit #1, Chilliwack, BC.",
  },
];
