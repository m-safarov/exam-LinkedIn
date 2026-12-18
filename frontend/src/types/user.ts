// OWNER: DEV 1 — User, Experience, and Education models matching backend/data/users.json.

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: number;
  school: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  headline: string;
  location: string;
  about: string;
  avatarUrl: string;
  coverUrl: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  createdAt: string;
}

export type UserSummary = Pick<User, 'id' | 'firstName' | 'lastName' | 'headline' | 'avatarUrl'>;

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  headline?: string;
  location?: string;
  about?: string;
  avatarUrl?: string;
  coverUrl?: string;
}

export type ExperienceInput = Omit<Experience, 'id'>;
export type EducationInput = Omit<Education, 'id'>;
