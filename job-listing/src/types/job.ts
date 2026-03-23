export interface Job {
  id: number;
  company: string;
  title: string;
  description: string;
  location: string;
  avatar: string;

  // NEW FIELDS
  responsibilities: string[];
  requirements: string[];
  whenWhere: string;

  posted: string;
  deadline: string;
  startDate: string;
  endDate: string;

  categories: string[];
  skills: string[];
}