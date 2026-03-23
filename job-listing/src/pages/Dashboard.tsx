import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import type { Job } from "../types/job";


const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">Job Listings</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job: Job) => (
          <JobCard key={job.id} job={job} /> 
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
