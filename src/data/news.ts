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
    excerpt: 'The Star reported in April 2021 that Thomas Kipkoech Karamai was among those seeking to succeed the then governor. The article also recorded his comments about his education, professional background and stated intentions at that time.',
    date: '13 April 2021',
    category: 'media',
    isPlaceholder: false,
    source: 'The Star',
    sourceUrl: 'https://www.the-star.co.ke/siasa/2021-06-02-more-than-10-aspirants-jostle-to-succeed-tolgos-in-elgeyo-marakwet'
  }
];
