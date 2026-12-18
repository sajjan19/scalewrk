/*
  Team cards on the About page. Punit is the founder; Mandeep is the founding recruiter.
  Photos live in /public/founders/ (square, at least 600×600). To swap one, replace the file
  or change `photo`. Leave photo empty ("") to show initials instead.
  Text inside [square brackets] renders as a highlighted PLACEHOLDER on the site.
*/

import type { ComponentType } from "react";
import { Camera, Clapperboard, Dog, Dumbbell, Mountain, Music, Plane, SquareTerminal, Sunset, UtensilsCrossed } from "lucide-react";
import { BoxingGlove, MuayThaiFighter, SoccerBall } from "@/components/icons";

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

export type Founder = {
  name: string;
  title: string;
  initials: string;
  photo: string;
  // Which part of the photo stays in view when it is cropped to a square on About (CSS object-position). Default "50% 35%"
  photoPosition?: string;
  location: string;
  bio: string[];
  experienceAt: string[]; // companies they recruited for (also shown on the Home strip)
  // "Background" list on the About card: past jobs (briefcase icon) and schools (graduation cap icon)
  previouslyAt?: { name: string; detail?: string }[]; // companies they worked at in other roles
  education?: { name: string; detail?: string }[]; // schools and programs
  email: string; // their own email for the Email button on About; while it says PLACEHOLDER, the button uses info@scalewrk.ai
  linkedin: string;
  calendlyUrl: string; // their own booking link; while it says PLACEHOLDER, the button uses the shared calendar
  outsideWork: { icon: Icon; label: string }[]; // "Outside of work" tags on the About card
};

export const founders: Founder[] = [
  {
    name: "Punit Singh",
    title: "Co-Founder and Principal Recruiter",
    initials: "PS",
    photo: "/founders/punit.jpg",
    location: "Vancouver, BC",
    bio: [
      "Punit has worked in tech recruiting since 2018, hiring for high-growth companies like TikTok, PayPal and Sully.ai. He has experience across technical and corporate recruiting, with a focus on AI startups.",
      "He has hired across engineering, sales and go-to-market teams. He leads the full hiring process, from sourcing and screening candidates to managing interviews and offers.",
    ],
    experienceAt: ["TikTok", "PayPal", "Sully.ai"],
    education: [{ name: "British Columbia Institute of Technology (BCIT)", detail: "School of Business + Media" }],
    email: "punit@scalewrk.ai",
    linkedin: "https://www.linkedin.com/in/singh-punit/",
    calendlyUrl: "https://calendly.com/PLACEHOLDER",
    outsideWork: [
      { icon: Dumbbell, label: "Fitness" },
      { icon: BoxingGlove, label: "Boxing" },
      { icon: Dog, label: "Ducky the dog" },
      { icon: Clapperboard, label: "Movies" },
      { icon: Music, label: "Music festivals" },
      { icon: Plane, label: "Travel" },
      { icon: UtensilsCrossed, label: "Foodie" },
    ],
  },
  {
    name: "Mandeep Sajjan",
    title: "Co-Founder and Head of AI",
    initials: "MS",
    photo: "/founders/mandeep-sajjan-square.jpg",
    location: "Seattle, WA and Vancouver, BC",
    bio: [
      "Mandeep powers the “AI” in our AI-powered sourcing. He manages the AI tools, automation and technical side of Scalewrk’s recruiting, building workflows that help startups build the teams behind their growth.",
      "He spent seven years at Apple in sales, the Genius Bar and Apple Business. As an AI automation consultant, he set up AI for businesses in Canada and the US to help them grow.",
    ],
    experienceAt: [],
    previouslyAt: [
      { name: "Apple", detail: "Sales, Genius Bar and Apple Business" },
      { name: "AI automation consulting", detail: "Set up AI to help businesses in Canada and the US grow" },
    ],
    education: [
      { name: "University of British Columbia (UBC)", detail: "BSc in Computer Science" },
      { name: "British Columbia Institute of Technology (BCIT)", detail: "New Media and Web Development" },
    ],
    email: "mandeep@scalewrk.ai",
    linkedin: "https://www.linkedin.com/in/mandeep-sajjan/",
    calendlyUrl: "https://calendly.com/PLACEHOLDER",
    outsideWork: [
      { icon: Dumbbell, label: "Fitness" },
      { icon: MuayThaiFighter, label: "Muay Thai" },
      { icon: SoccerBall, label: "Soccer" },
      { icon: Mountain, label: "Hiking" },
      { icon: SquareTerminal, label: "Claude Code" },
      { icon: Camera, label: "Photography" },
      { icon: Sunset, label: "Sunsets" },
      { icon: Music, label: "Music festivals" },
      { icon: Plane, label: "Travel" },
      { icon: UtensilsCrossed, label: "Foodie" },
    ],
  },
];

// Anchor for a founder's card on the About page, e.g. "Punit Singh" → "punit-singh" (/about#punit-singh)
export function founderId(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
