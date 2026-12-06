export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: 'media' | 'statement' | 'event';
  isPlaceholder: boolean;
  source?: string;
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'Profile: Elgeyo Marakwet Gubernatorial Aspirant',
    excerpt: 'Third-party media profile from June 2021 identifying Thomas Kipkoech Karamai as a gubernatorial aspirant.',
    date: 'June 2021',
    category: 'media',
    isPlaceholder: false,
    source: 'The Star'
  },
  {
    id: '2',
    title: 'Public Statements',
    excerpt: 'Official public statements and press releases will be published here when available.',
    date: 'TBD',
    category: 'statement',
    isPlaceholder: true
  },
  {
    id: '3',
    title: 'Media Appearances',
    excerpt: 'Information about media interviews and public appearances will be published here when available.',
    date: 'TBD',
    category: 'media',
    isPlaceholder: true
  },
  {
    id: '4',
    title: 'Community Events',
    excerpt: 'Updates on community engagement activities and public events will be published here when available.',
    date: 'TBD',
    category: 'event',
    isPlaceholder: true
  }
];
