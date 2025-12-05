export interface Candidate {
  id: string;
  name: string;
  image: string;
  details?: string;
  odds?: number;
  votePercentage?: number;
}

export interface Category {
  id: string;
  title: string;
  status: 'OPEN' | 'CLOSED';
  image: string;
  candidates: Candidate[];
  totalVotes?: string;
}

export interface User {
  name: string;
  avatar: string;
  points: number;
  email?: string;
}

export interface VoteHistory {
  id: string;
  category: string;
  candidate: string;
  points: number;
  date: string;
  status: 'CONFIRMED' | 'PENDING' | 'LOST';
}
