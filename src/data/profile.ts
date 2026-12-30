// Links shown on the home page and in the footer. Posts and projects are not
// here: they come from the markdown files in src/data via src/lib/case-studies.ts.
export type ContactLink = {
  label: string;
  value: string;
};

export const contactData: ContactLink[] = [
  {
    label: "Resume",
    value: "https://resume.alialjaffer.com",
  },
  {
    label: "Docs",
    value: "https://docs.alialjaffer.com/",
  },
  {
    label: "GitHub",
    value: "https://github.com/alialjaffer",
  },
  {
    label: "LinkedIn",
    value: "https://linkedin.com/in/alialjaffer",
  },
  {
    label: "X",
    value: "https://x.com/alialjaffer",
  },
  {
    label: "YouTube",
    value: "https://www.youtube.com/@aliAljaffer",
  },
];
