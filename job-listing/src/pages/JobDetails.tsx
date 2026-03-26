import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchJobById } from "../api/jobsApi";
import type { Job } from "../types/job";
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

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const loadJob = async () => {
      try {
        const data = await fetchJobById(id);
        setJob(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!job) return <div className="p-10">Job not found</div>;

  return (
    <div className="bg-[#F8FAFC] min-h-screen px-6 py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* LEFT */}
        <div className="md:col-span-2 space-y-12">

          <section>
            <h2 className="text-2xl font-semibold mb-4">Description</h2>
            <p>{job.description}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Responsibilities</h2>
            <ul>
              {job.responsibilities?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Ideal Candidate</h2>
            <ul>
              {job.requirements?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">When & Where</h2>
            <p>{job.whenWhere}</p>
          </section>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl">
            <h3>About</h3>

            <Item icon={CalendarDays} label="Posted" value={job.posted} />
            <Item icon={Flame} label="Deadline" value={job.deadline} />
            <Item icon={MapPin} label="Location" value={job.location} />
            <Item icon={Calendar} label="Start" value={job.startDate} />
            <Item icon={Calendar} label="End" value={job.endDate} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default JobDetails;