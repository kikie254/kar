export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: 'media' | 'statement' | 'event';
  isPlaceholder: boolean;
  source?: string;
  sourceUrl?: string;
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'More than 10 aspirants jostle to succeed Tolgos in Elgeyo Marakwet',
    excerpt: 'The Star’s April 2021 report identified Thomas Kipkoech Karamai among those seeking to succeed the then governor and recorded his comments about his background and stated intentions at that time.',
    date: '13 April 2021',
    category: 'media',
    isPlaceholder: false,
    source: 'The Star',
    sourceUrl: 'https://www.the-star.co.ke/sports/football/2021-06-02-more-than-10-aspirants-jostle-to-succeed-tolgos-in-elgeyo-marakwet'
  },
  {
    id: '2',
    title: 'Public Statements',
    excerpt: 'Official public statements and press releases will be listed here when supplied and approved for publication.',
    date: 'Awaiting material',
    category: 'statement',
    isPlaceholder: true
  },
  {
    id: '3',
    title: 'Media Appearances',
    excerpt: 'Verified media interviews and public appearances will be listed here with dates and source links.',
    date: 'Awaiting material',
    category: 'media',
    isPlaceholder: true
  }
];
