import type { Job } from "../types/job";

const jobs: Job[] = [
  {
    id: 1,
    company: "Google",
    title: "Frontend Developer",
    description: "Build modern UI with React.",
    location: "Remote",
    avatar: "https://i.pravatar.cc/100?img=1"
  },
  {
    id: 2,
    company: "Amazon",
    title: "Backend Developer",
    description: "Work with Node.js APIs.",
    location: "USA",
    avatar: "https://i.pravatar.cc/100?img=2"
  },
  {
    id: 3,
    company: "Microsoft",
    title: "Full Stack Developer",
    description: "Frontend + Backend systems.",
    location: "UK",
    avatar: "https://i.pravatar.cc/100?img=3"
  }
];

export default jobs;
export type {Job}

