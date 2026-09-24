import {
  FileText, Users, Briefcase, Award, GraduationCap, UserRound, PhoneOff
} from "lucide-react";

export const PROGRAM_CARDS = [
  { icon: FileText,  title: "Live Project",           subtitle: "Real World Learning" },
  { icon: Users,     title: "Personalized Guidance",  subtitle: "Expert Mentoring" },
  { icon: Briefcase, title: "Internship opportunity", subtitle: "Industry Exposure" },
  { icon: Award,     title: "Career Support",         subtitle: "Achieve your goals" },
];

export const PREMIUM_FEATURES = [
  "Select the domains as per your interest",
  "100% refund if not placed within 30 days",
  "Industry relevant work",
  "Verified Partnered companies",
];

export const AUDIENCE_CARDS = [
  { icon: UserRound,     title: "Career Starters & Internship Seekers" },
  { icon: GraduationCap, title: "College Students or Fresh Graduates" },
  { icon: Briefcase,     title: "Lacking Practical Experience" },
  { icon: PhoneOff,      title: "Struggling to Get Interview Calls" },
];

export const FAQS = [
  { q: "Who can apply?", a: "Any college student or fresh graduates who wants to gain real work experience." },
  { q: "How long does it take to get an internship?", a: "We aim to place you within 30 days of enrollment." },
  { q: "What kind of internships do we offer you?", a: "We offer internships based on your selected domain. Both remote and on-site options are available." },
  { q: "Do I get a certificate or experience letter?", a: "Yes. The company you work with will issue an experience letter or certificate of completion." },
  { q: "Is this a guaranteed job or is this a PPO opportunity?", a: "No. We help you get an internship. A full-time job depends on your performance and the company's hiring needs." },
  { q: "How do I pay?", a: "You can pay online via credit/debit card, UPI, or net banking." },
];

/* Carousel resting positions — front upper, front lower, then two faded */
export const SLOTS = [
  { x: 0,   y: 10,  opacity: 1,    scale: 1,    z: 20 },
  { x: 60,  y: 250, opacity: 1,    scale: 1,    z: 20 },
  { x: 210, y: 55,  opacity: 0.28, scale: 0.95, z: 10 },
  { x: 240, y: 295, opacity: 0.22, scale: 0.95, z: 10 },
];

/* Tighter offsets for the Who-this-is-for block */
export const AUDIENCE_SLOTS = [
  { x: 0,   y: 0,   opacity: 1,    scale: 1,    z: 20 },
  { x: 45,  y: 175, opacity: 1,    scale: 1,    z: 20 },
  { x: 170, y: 35,  opacity: 0.28, scale: 0.95, z: 10 },
  { x: 195, y: 210, opacity: 0.22, scale: 0.95, z: 10 },
];