export interface MoviesFace {
  id: string;
  title: string;
  name: string;
  year: number;
  rating: number;
  duration: number;
  image_url: string;
  discover: boolean;
  trending: boolean;
  director: string;
  cast: string[];
  language: string;
  synopsis: string;
  createdAt: Date;
  myListId: string[] | null;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  password: string;
  myList: string[] | null;
}
