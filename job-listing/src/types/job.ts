export interface Job {
  id: string;
  title: string;
  description: string;
  responsibilities: string;
  requirements: string;
  idealCandidate?: string;
  categories: string[];
  opType: "inPerson" | "virtual" | string;
  startDate: string;
  endDate: string;
  deadline: string;
  location: string[]; // the API returns an array
  requiredSkills: string[]; // the API returns an array
  whenAndWhere?: string;

  createdBy?: string;
  orgID?: string;
  datePosted?: string;
  status?: string;
  applicantsCount?: number;
  viewsCount?: number;
  orgName?: string;
  logoUrl?: string;
  isBookmarked?: boolean;
  isRolling?: boolean;
  questions?: any;
  perksAndBenefits?: any;
  isPaid?: boolean;
  average_rating?: number;
  total_reviews?: number;
  engagementType?: string;
  paymentOption?: any;
  orgPrimaryPhone?: string;
  orgEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}