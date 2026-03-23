import type { Job } from "../types/job";

const jobs: Job[] = [
  {
    id: 1,
    company: "Google",
    title: "Frontend Developer",
    description: "Build modern UI with React and Tailwind.",
    location: "Remote",
    avatar: "https://i.pravatar.cc/100?img=1",

    responsibilities: [
      "Develop responsive UI components",
      "Collaborate with designers",
      "Optimize performance",
      "Maintain code quality"
    ],
    requirements: [
      "2+ years React experience",
      "Good CSS skills",
      "Team player",
      "Problem-solving mindset"
    ],
    whenWhere: "Onboarding at Google HQ, then remote",

    posted: "Jul 1, 2023",
    deadline: "Jul 31, 2023",
    startDate: "Aug 02, 2023",
    endDate: "Sep 02, 2023",

    categories: ["Design", "Marketing"],
    skills: ["React", "Tailwind", "JavaScript"]
  },

  {
    id: 2,
    company: "Amazon",
    title: "Backend Developer",
    description: "Work with scalable Node.js services.",
    location: "USA",
    avatar: "https://i.pravatar.cc/100?img=2",

    responsibilities: [
      "Build REST APIs",
      "Handle database operations",
      "Ensure scalability",
      "Write clean code"
    ],
    requirements: [
      "Node.js experience",
      "SQL/NoSQL knowledge",
      "API design skills"
    ],
    whenWhere: "Seattle office",

    posted: "Jun 20, 2023",
    deadline: "Jul 25, 2023",
    startDate: "Aug 10, 2023",
    endDate: "Oct 10, 2023",

    categories: ["IT"],
    skills: ["Node.js", "Express", "MongoDB"]
  },

  {
    id: 3,
    company: "Microsoft",
    title: "Full Stack Developer",
    description: "Frontend + backend systems development.",
    location: "UK",
    avatar: "https://i.pravatar.cc/100?img=3",

    responsibilities: [
      "Build full-stack features",
      "Integrate APIs",
      "Debug issues"
    ],
    requirements: [
      "React + Node",
      "Git knowledge",
      "Good communication"
    ],
    whenWhere: "London office",

    posted: "Jun 15, 2023",
    deadline: "Jul 20, 2023",
    startDate: "Aug 01, 2023",
    endDate: "Nov 01, 2023",

    categories: ["IT"],
    skills: ["React", "Node.js", "TypeScript"]
  },

  {
    id: 4,
    company: "Meta",
    title: "UI Designer",
    description: "Design clean and modern interfaces.",
    location: "Remote",
    avatar: "https://i.pravatar.cc/100?img=4",

    responsibilities: [
      "Create UI mockups",
      "Work with dev team",
      "Improve UX"
    ],
    requirements: [
      "Figma skills",
      "Creativity",
      "Portfolio required"
    ],
    whenWhere: "Remote collaboration",

    posted: "Jul 5, 2023",
    deadline: "Aug 5, 2023",
    startDate: "Aug 15, 2023",
    endDate: "Oct 15, 2023",

    categories: ["Design"],
    skills: ["Figma", "UX", "UI"]
  },

  {
    id: 5,
    company: "Netflix",
    title: "DevOps Engineer",
    description: "Maintain CI/CD pipelines.",
    location: "USA",
    avatar: "https://i.pravatar.cc/100?img=5",

    responsibilities: [
      "Manage deployments",
      "Automate pipelines",
      "Monitor systems"
    ],
    requirements: [
      "AWS knowledge",
      "Docker experience",
      "CI/CD tools"
    ],
    whenWhere: "California office",

    posted: "Jun 10, 2023",
    deadline: "Jul 15, 2023",
    startDate: "Aug 01, 2023",
    endDate: "Dec 01, 2023",

    categories: ["IT"],
    skills: ["AWS", "Docker", "CI/CD"]
  },

  {
    id: 6,
    company: "Tesla",
    title: "Software Engineer",
    description: "Work on innovative tech solutions.",
    location: "USA",
    avatar: "https://i.pravatar.cc/100?img=6",

    responsibilities: [
      "Develop software systems",
      "Test features",
      "Fix bugs"
    ],
    requirements: [
      "Strong coding skills",
      "Problem solving",
      "Teamwork"
    ],
    whenWhere: "Texas office",

    posted: "Jul 2, 2023",
    deadline: "Jul 30, 2023",
    startDate: "Aug 10, 2023",
    endDate: "Nov 10, 2023",

    categories: ["Engineering"],
    skills: ["C++", "Python", "Algorithms"]
  },

  {
    id: 7,
    company: "Spotify",
    title: "Mobile Developer",
    description: "Build mobile apps for music streaming.",
    location: "Sweden",
    avatar: "https://i.pravatar.cc/100?img=7",

    responsibilities: [
      "Develop mobile features",
      "Fix bugs",
      "Optimize performance"
    ],
    requirements: [
      "React Native",
      "Mobile UI experience"
    ],
    whenWhere: "Stockholm office",

    posted: "Jun 25, 2023",
    deadline: "Jul 28, 2023",
    startDate: "Aug 05, 2023",
    endDate: "Oct 05, 2023",

    categories: ["Mobile"],
    skills: ["React Native", "iOS", "Android"]
  },

  {
    id: 8,
    company: "Airbnb",
    title: "Product Manager",
    description: "Lead product development lifecycle.",
    location: "Remote",
    avatar: "https://i.pravatar.cc/100?img=8",

    responsibilities: [
      "Define product vision",
      "Coordinate teams",
      "Track progress"
    ],
    requirements: [
      "Leadership",
      "Communication",
      "Product thinking"
    ],
    whenWhere: "Remote",

    posted: "Jul 3, 2023",
    deadline: "Aug 1, 2023",
    startDate: "Aug 12, 2023",
    endDate: "Dec 12, 2023",

    categories: ["Management"],
    skills: ["Leadership", "Agile", "Scrum"]
  },

  {
    id: 9,
    company: "Uber",
    title: "Data Analyst",
    description: "Analyze business data and trends.",
    location: "USA",
    avatar: "https://i.pravatar.cc/100?img=9",

    responsibilities: [
      "Analyze datasets",
      "Create reports",
      "Support decisions"
    ],
    requirements: [
      "SQL",
      "Excel",
      "Data visualization"
    ],
    whenWhere: "New York office",

    posted: "Jun 18, 2023",
    deadline: "Jul 22, 2023",
    startDate: "Aug 03, 2023",
    endDate: "Nov 03, 2023",

    categories: ["Data"],
    skills: ["SQL", "Power BI", "Excel"]
  },

  {
    id: 10,
    company: "Adobe",
    title: "Graphic Designer",
    description: "Create visual assets and branding.",
    location: "Remote",
    avatar: "https://i.pravatar.cc/100?img=10",

    responsibilities: [
      "Design marketing assets",
      "Work with brand team",
      "Maintain consistency"
    ],
    requirements: [
      "Photoshop",
      "Illustrator",
      "Creativity"
    ],
    whenWhere: "Remote",

    posted: "Jul 6, 2023",
    deadline: "Aug 6, 2023",
    startDate: "Aug 20, 2023",
    endDate: "Oct 20, 2023",

    categories: ["Design"],
    skills: ["Photoshop", "Illustrator", "Branding"]
  }
];

export default jobs;