export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  verified: boolean;
  category: 'education' | 'professional' | 'public-service' | 'other';
}

export const publicRecordData: TimelineEvent[] = [
  {
    year: "Reported 2021",
    title: "Education — Strathmore University",
    description: "A June 2021 profile in The Star reported that Thomas Kipkoech Karamai holds a degree in Economics from Strathmore University.",
    verified: true,
    category: 'education'
  },
  {
    year: "Date not specified",
    title: "County Government Experience",
    description: "Historical reporting referred to county-government experience. The available source material does not specify the position, department or dates.",
    verified: false,
    category: 'public-service'
  },
  {
    year: "Date not specified",
    title: "Senior Accounts Management",
    description: "Historical reporting referred to senior accounts-management roles in public and private sector organisations. Specific employers and dates are not stated in the available source material.",
    verified: false,
    category: 'professional'
  },
  {
    year: "2021",
    title: "Gubernatorial Aspirant",
    description: "The Star identified Karamai among those aspiring to succeed the then governor of Elgeyo Marakwet in its 2021 reporting.",
    verified: true,
    category: 'other'
  }
];
