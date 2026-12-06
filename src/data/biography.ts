export interface BiographySection {
  title: string;
  content: string;
  verified: boolean;
  source?: string;
}

export const biographyData: BiographySection[] = [
  {
    title: "Personal Background",
    content: "Details awaiting confirmation from candidate.",
    verified: false
  },
  {
    title: "Education",
    content: "According to a June 2021 profile in The Star newspaper, Thomas Kipkoech Karamai holds a degree in Economics from Strathmore University.",
    verified: true,
    source: "The Star, June 2021"
  },
  {
    title: "Professional Experience",
    content: "Historical reporting described experience in senior accounts management roles in both public and private sector companies. Specific employers, dates, and responsibilities require confirmation.",
    verified: false,
    source: "Third-party historical reporting"
  },
  {
    title: "Public Service Experience",
    content: "Previous reports referenced county government experience. Specific positions, dates, and departments require verification.",
    verified: false,
    source: "Third-party historical reporting"
  },
  {
    title: "Public Activities",
    content: "Information regarding community involvement and public activities is pending confirmation.",
    verified: false
  }
];
