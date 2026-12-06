export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  verified: boolean;
  category: 'education' | 'professional' | 'public-service' | 'other';
}

export const publicRecordData: TimelineEvent[] = [
  {
    year: "Date TBD",
    title: "Education - Strathmore University",
    description: "Degree in Economics from Strathmore University (as reported by The Star, June 2021). Specific dates require confirmation.",
    verified: true,
    category: 'education'
  },
  {
    year: "Date TBD",
    title: "County Government Experience",
    description: "Previously held position(s) in county government. Specific role, department, and dates require verification.",
    verified: false,
    category: 'public-service'
  },
  {
    year: "Date TBD",
    title: "Senior Accounts Management",
    description: "Experience in senior accounts management roles in public and private companies. Specific employers and dates require confirmation.",
    verified: false,
    category: 'professional'
  },
  {
    year: "2021",
    title: "Gubernatorial Aspirant",
    description: "Identified as a gubernatorial aspirant for Elgeyo Marakwet County in June 2021 media reporting.",
    verified: true,
    category: 'other'
  }
];
