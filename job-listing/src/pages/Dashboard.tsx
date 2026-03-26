import { fetchJobs } from "../api/jobsApi";
import JobCard from "../components/JobCard";
import type { Job } from "../types/job";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await fetchJobs();
        setJobs(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-6 py-8">
      {/* Top Bar */}
      <div className="max-w-3xl mx-auto flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Opportunities</h1>
          <p className="text-sm text-gray-500 mt-1">Showing 73 results</p>
        </div>

        <div className="text-sm text-gray-600">
          Sort by:{" "}
          <span className="font-medium text-gray-800">Most relevant</span>
        </div>
      </div>

      {/* Job List */}
      <div className="max-w-3xl mx-auto space-y-6">
        {jobs.map((job: Job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
