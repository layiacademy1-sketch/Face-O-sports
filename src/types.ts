export interface Interview {
  id: string;
  youtubeId: string;
  title: string;
  category: string;
  duration: string;
  date: string;
  thumbnailUrl: string;
  interviewee: {
    name: string;
    role: string;
    club?: string;
  };
}

export interface AthleteSpotlight {
  id: string;
  name: string;
  category: "anciens" | "moment" | "talents" | "clubs" | "histoires";
  role: string;
  sport: string;
  achievements: string[];
  bio: string;
  imageUrl: string;
  period?: string;
  likes: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  role: string; // e.g. "Sportif", "Clubs", "Passionné", "Autre"
  message: string;
}
