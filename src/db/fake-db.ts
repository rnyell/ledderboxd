type Users = Map<
  string,
  {
    id: string;
    email: string;
    password: string;
    createdAt: number;
  }
>;

type Sessions = Map<
  string,
  {
    userId: string;
    createdAt: number;
    lastActivity: number;
  }
>;

type Movie = {
  userId: string;
  movieId: number;
  title: string;
};

export const users: Users = new Map();

export const sessions: Sessions = new Map();

export const bookmarked: Movie[] = [];

export const watched: Movie[] = [];
