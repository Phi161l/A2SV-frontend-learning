import type { Job } from "../types/job";
import { useNavigate } from "react-router-dom";

type Props = {
  job: Job;
};

const JobCard = ({ job }: Props) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/job/${job.id}`)}
      className="cursor-pointer bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition hover:-translate-y-0.5"
    >
      {/* Header */}
      <div className="flex items-start gap-4">
        <img
          src={job.logoUrl || "https://via.placeholder.com/48"} // fallback if logo missing
          alt="logo"
          className="w-12 h-12 rounded-full object-cover"
        />

        <div>
          <h2 className="text-base font-semibold text-gray-800">{job.title}</h2>

          <p className="text-sm text-gray-500 mt-1">
            {job.orgName} • {Array.isArray(job.location) ? job.location.join(", ") : job.location}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mt-4 leading-relaxed">
        {job.description}
      </p>

      {/* Tags */}
      <div className="flex gap-2 mt-5 flex-wrap">
        {/* OpType */}
        <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600 font-medium">
          {job.opType === "virtual" ? "Virtual" : "In Person"}
        </span>

        {/* Categories */}
        {job.categories?.map((cat: string) => (
          <span
            key={cat}
            className="px-3 py-1 text-xs rounded-full border border-orange-300 text-orange-500 font-medium"
          >
            {cat}
          </span>
        ))}

        {/* Skills */}
        {job.requiredSkills?.map((skill: string) => (
          <span
            key={skill}
            className="px-3 py-1 text-xs rounded-full border border-indigo-300 text-indigo-500 font-medium"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default JobCard;