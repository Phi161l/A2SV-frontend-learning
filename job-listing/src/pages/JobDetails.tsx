import { useParams } from "react-router-dom";
import jobs from "../data/jobs";
import {
  CalendarDays,
  Flame,
  MapPin,
  Calendar,
} from "lucide-react";

const Item = ({ icon: Icon, label, value }: any) => (
  <div className="flex items-start gap-3">
    <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-500">
      <Icon size={18} />
    </div>
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm font-medium text-gray-700">{value}</p>
    </div>
  </div>
);

const JobDetails = () => {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === Number(id));

  if (!job) return <div className="p-10">Job not found</div>;

  return (
    <div className="bg-[#F8FAFC] min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* LEFT */}
        <div className="md:col-span-2 space-y-12">
          
          {/* Description */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Description
            </h2>
            <p className="text-gray-500 leading-relaxed text-[15px]">
              {job.description}
            </p>
          </section>

          {/* Responsibilities */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Responsibilities
            </h2>
            <ul className="space-y-3">
              {job.responsibilities?.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 text-[15px]">
                  <span className="mt-1 w-5 h-5 flex items-center justify-center rounded-full border border-green-400 text-green-500 text-xs">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Ideal Candidate */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Ideal Candidate we want
            </h2>
            <ul className="space-y-3 text-gray-600 text-[15px]">
              {job.requirements?.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* When & Where */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              When & Where
            </h2>
            <div className="flex items-start gap-3 text-gray-600 text-[15px]">
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100">
                <MapPin size={18} />
              </div>
              <p>{job.whenWhere}</p>
            </div>
          </section>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          
          {/* About */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-5">
              About
            </h3>

            <div className="space-y-5">
              <Item icon={CalendarDays} label="Posted On" value={job.posted} />
              <Item icon={Flame} label="Deadline" value={job.deadline} />
              <Item icon={MapPin} label="Location" value={job.location} />
              <Item icon={Calendar} label="Start Date" value={job.startDate} />
              <Item icon={Calendar} label="End Date" value={job.endDate} />
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.categories?.map((cat, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 text-xs rounded-full font-medium
                    ${
                      cat === "Marketing"
                        ? "bg-orange-100 text-orange-500"
                        : "bg-green-100 text-green-500"
                    }`}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Required Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skills?.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-md bg-indigo-50 text-indigo-600 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;