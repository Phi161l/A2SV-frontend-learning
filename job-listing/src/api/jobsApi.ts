import type { Job } from "../types/job";

type JobsResponse = {
  success: boolean;
  message: string;
  data: Job[];
  errors: any;
  count: number;
};

const BASE_URL = "https://akil-backend.onrender.com/opportunities/search";

export const fetchJobs = async (): Promise<JobsResponse> => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data: JobsResponse = await response.json();
  return data;
};

