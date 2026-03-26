import type { Job } from "../types/job";

type JobsResponse = {
  success: boolean;
  message: string;
  data: Job[];
  errors: any;
  count: number;
};

type SingleJobResponse = {
  success: boolean;
  message: string;
  data: Job;
  errors: any;
  count: number;
};

const BASE_URL = "https://akil-backend.onrender.com/opportunities";


// ✅ fetch all jobs
export const fetchJobs = async (): Promise<JobsResponse> => {
  const response = await fetch(`${BASE_URL}/search`);

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data: JobsResponse = await response.json();
  return data;
};


// ✅ fetch job by id
export const fetchJobById = async (
  id: string
): Promise<SingleJobResponse> => {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch job");
  }

  const data: SingleJobResponse = await response.json();
  return data;
};