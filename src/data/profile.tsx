// Links shown on the home page and in the footer. Posts and projects are not
// here: they come from the markdown files in src/data via src/lib/case-studies.ts.
import type { IconType } from "react-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faFileLines } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedin,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { SiBookstack } from "react-icons/si";

export type ContactLink = {
  label: string;
  handle: string;
  value: string;
  icon: IconDefinition | IconType;
};

export const contactData: ContactLink[] = [
  {
    label: "Resume",
    handle: "resume.alialjaffer.com",
    value: "https://resume.alialjaffer.com",
    icon: faFileLines,
  },
  {
    label: "Docs",
    handle: "docs.alialjaffer.com",
    value: "https://docs.alialjaffer.com/",
    icon: SiBookstack,
  },
  {
    label: "GitHub",
    handle: "github/aliAljaffer",
    value: "https://github.com/alialjaffer",
    icon: faGithub,
  },
  {
    label: "LinkedIn",
    handle: "linkedin/aliAljaffer",
    value: "https://linkedin.com/in/alialjaffer",
    icon: faLinkedin,
  },
  {
    label: "X",
    handle: "x/aliAljaffer",
    value: "https://x.com/alialjaffer",
    icon: faXTwitter,
  },
  {
    label: "YouTube",
    handle: "youtube/aliAljaffer",
    value: "https://www.youtube.com/@aliAljaffer",
    icon: faYoutube,
  },
];
