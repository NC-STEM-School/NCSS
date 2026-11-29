export interface CompetitionItem {
  id: string;
  name: string;
  level: 'International' | 'National' | 'Regional';
  award: string;
  date: string;
  projectTitle?: string;
  summary: string;
  description: string;
  participants: string[];
  supervisor?: string;
  location?: string;
  imageUrl: string;
  fallbackImage: string;
}

export interface ExchangeProgramItem {
  id: string;
  name: string;
  category: string;
  date?: string;
  summary: string;
  description: string;
  participants?: string[];
  outcomes: string[];
  imageUrl: string;
  fallbackImage: string;
}

export interface ClubActivityAchievement {
  title: string;
  date: string;
  description: string;
  imageUrl?: string;
}

export interface ClubItem {
  id: string;
  name: string;
  founded: string;
  founders: string;
  email?: string;
  summary: string;
  description: string;
  logoUrl: string;
  teamImageUrl: string;
  fallbackLogo: string;
  fallbackTeamImage: string;
  achievements?: ClubActivityAchievement[];
}
