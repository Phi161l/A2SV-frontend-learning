import type { Job } from "../types/job";

type Props = {
  job: Job;
};

const JobCard = ({ job }: Props) => {
  return (
    <div className="bg-[#F9FAFB] border border-gray-200 rounded-3xl p-6 max-w-2xl w-full shadow-sm hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex items-start gap-4">
        <img
          src={job.avatar}
          alt="logo"
          className="w-14 h-14 rounded-full object-cover"
        />

        <div>
          <h2 className="text-xl font-semibold text-gray-800">{job.title}</h2>
          <p className="text-gray-500 text-sm mt-1">
            {job.company} • {job.location}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mt-4 leading-relaxed">
        {job.description}
      </p>

      {/* Tags */}
      <div className="flex gap-3 mt-5 flex-wrap">
        <span className="px-4 py-1.5 text-sm rounded-full bg-green-100 text-green-600 font-medium">
          In Person
        </span>

        <span className="px-4 py-1.5 text-sm rounded-full border border-orange-300 text-orange-500 font-medium">
          Education
        </span>

        <span className="px-4 py-1.5 text-sm rounded-full border border-blue-400 text-blue-500 font-medium">
          IT
        </span>
      </div>
    </div>
  );
};

export default JobCard;
