export interface BiographySection {
  title: string;
  content: string;
  verified: boolean;
  source?: string;
}

export const biographyData: BiographySection[] = [
  {
    title: "Education",
    content: "A June 2021 profile in The Star reported that Thomas Kipkoech Karamai holds a degree in Economics from Strathmore University.",
    verified: true,
    source: "The Star, June 2021"
  },
  {
    title: "Professional Experience",
    content: "Historical media reporting described experience in senior accounts-management roles in public and private sector organisations. The available report does not identify specific employers, job titles or dates.",
    verified: false,
    source: "Historical media reporting"
  },
  {
    title: "Public Service",
    content: "Historical reporting also referred to experience in county government. Specific positions, departments and dates are not detailed in the available source material.",
    verified: false,
    source: "Historical media reporting"
  }
];
