const firstNames = ["Olivia","Liam","Emma","Noah","Ava","Ethan","Sophia","Mason","Isabella","Logan","Mia","Lucas","Amelia","Aiden","Harper","Elijah","Evelyn","James","Abigail","Benjamin","Aria","Daniel","Chloe","Henry","Ella"];
const lastNames = ["Carter","Bennett","Hayes","Brooks","Reed","Morgan","Foster","Hughes","Parker","Sullivan","Rivera","Coleman","Patel","Nguyen","Kim","Garcia","Murphy","Walsh","Lopez","Wright","Khan","Singh","Diaz","Bauer","Cohen"];
const roles = ["Senior Frontend Engineer","Product Designer","Data Scientist","Backend Engineer","DevOps Engineer","Product Manager","UX Researcher","Engineering Manager","ML Engineer","Mobile Developer"];
const locations = ["San Francisco, CA","New York, NY","Remote","London, UK","Berlin, DE","Toronto, CA","Austin, TX","Seattle, WA","Amsterdam, NL","Singapore"];
const skills = ["React","TypeScript","Node.js","Python","Figma","AWS","Kubernetes","GraphQL","SQL","ML","Go","Rust","Swift","Kotlin","Tailwind"];
const sources = ["LinkedIn","Referral","Company Site","Indeed","AngelList","GitHub"];
const statuses = ["new","screening","interview","offer","hired","rejected"];

function pick(arr, seed) { return arr[seed % arr.length]; }

export const candidates = Array.from({ length: 28 }).map((_, i) => {
  const fn = pick(firstNames, i * 3 + 1);
  const ln = pick(lastNames, i * 7 + 2);
  const name = `${fn} ${ln}`;
  const role = pick(roles, i + 1);
  const status = statuses[i % statuses.length];
  const skillSet = Array.from({ length: 4 }).map((_, j) => pick(skills, i * 2 + j * 5));
  return {
    id: `c-${1000 + i}`,
    name,
    email: `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`,
    role,
    location: pick(locations, i + 4),
    experience: 2 + (i % 12),
    status,
    matchScore: 55 + ((i * 13) % 45),
    skills: Array.from(new Set(skillSet)),
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundType=gradientLinear`,
    appliedAt: new Date(Date.now() - i * 86400000 * 2).toISOString(),
    salary: `$${110 + (i % 8) * 10}k - $${150 + (i % 8) * 12}k`,
    source: pick(sources, i + 2),
    phone: `+1 (555) ${100 + i}-${1000 + i * 7}`,
    summary:
      `${name} is a ${role.toLowerCase()} with ${2 + (i % 12)}+ years of experience shipping production-grade products at scale. Strong collaborator with a proven track record of cross-functional delivery.`,
  };
});

export const jobs = [
  { id: "j-1", title: "Senior Frontend Engineer", department: "Engineering", location: "Remote", type: "Full-time", status: "open", applicants: 47, posted: "2 days ago", salary: "$140k - $180k", hiringManager: "Alex Kim" },
  { id: "j-2", title: "Product Designer", department: "Design", location: "New York, NY", type: "Full-time", status: "open", applicants: 32, posted: "5 days ago", salary: "$120k - $160k", hiringManager: "Mia Chen" },
  { id: "j-3", title: "Data Scientist", department: "Data", location: "San Francisco, CA", type: "Full-time", status: "open", applicants: 64, posted: "1 week ago", salary: "$150k - $200k", hiringManager: "Jordan Patel" },
  { id: "j-4", title: "DevOps Engineer", department: "Engineering", location: "Remote", type: "Contract", status: "paused", applicants: 18, posted: "2 weeks ago", salary: "$130k - $170k", hiringManager: "Sam Rivera" },
  { id: "j-5", title: "Product Manager", department: "Product", location: "London, UK", type: "Full-time", status: "open", applicants: 89, posted: "3 days ago", salary: "£90k - £120k", hiringManager: "Casey Brooks" },
  { id: "j-6", title: "ML Engineer", department: "AI/ML", location: "Remote", type: "Full-time", status: "draft", applicants: 0, posted: "Draft", salary: "$160k - $210k", hiringManager: "Dana Foster" },
  { id: "j-7", title: "Engineering Manager", department: "Engineering", location: "Berlin, DE", type: "Full-time", status: "closed", applicants: 124, posted: "1 month ago", salary: "€110k - €140k", hiringManager: "Riley Bauer" },
];

export const interviews = candidates.slice(0, 10).map((c, i) => ({
  id: `i-${i + 1}`,
  candidate: c.name,
  candidateId: c.id,
  role: c.role,
  date: new Date(Date.now() + i * 86400000).toISOString().split("T")[0],
  time: `${9 + (i % 8)}:${i % 2 ? "30" : "00"}`,
  interviewer: pick(["Alex Kim", "Mia Chen", "Jordan Patel", "Sam Rivera", "Casey Brooks"], i),
  type: ["Phone", "Video", "On-site", "Technical"][i % 4],
  status: i < 6 ? "scheduled" : i < 8 ? "completed" : "cancelled",
}));

export const notifications = [
  { id: "n-1", title: "New application", message: "Olivia Carter applied for Senior Frontend Engineer", type: "info", time: "2m ago", read: false },
  { id: "n-2", title: "Interview confirmed", message: "Liam Bennett confirmed his 3:00 PM interview", type: "success", time: "15m ago", read: false },
  { id: "n-3", title: "Offer accepted", message: "Emma Hayes accepted the Product Designer offer", type: "success", time: "1h ago", read: false },
  { id: "n-4", title: "Job posting expiring", message: "DevOps Engineer posting expires in 2 days", type: "warning", time: "3h ago", read: true },
  { id: "n-5", title: "Interview rescheduled", message: "Noah Brooks rescheduled to Friday 10:00 AM", type: "info", time: "5h ago", read: true },
  { id: "n-6", title: "Background check failed", message: "Action required for Mason Foster", type: "error", time: "1d ago", read: true },
  { id: "n-7", title: "Weekly report ready", message: "Your hiring metrics report is ready to view", type: "info", time: "2d ago", read: true },
];

export const pipelineStats = [
  { stage: "New", count: 124, color: "var(--chart-1)" },
  { stage: "Screening", count: 78, color: "var(--chart-2)" },
  { stage: "Interview", count: 42, color: "var(--chart-3)" },
  { stage: "Offer", count: 14, color: "var(--chart-4)" },
  { stage: "Hired", count: 8, color: "var(--chart-5)" },
];

export const hiringTrend = [
  { month: "Jan", applied: 220, hired: 12 },
  { month: "Feb", applied: 280, hired: 15 },
  { month: "Mar", applied: 340, hired: 18 },
  { month: "Apr", applied: 410, hired: 22 },
  { month: "May", applied: 380, hired: 19 },
  { month: "Jun", applied: 460, hired: 26 },
  { month: "Jul", applied: 520, hired: 31 },
  { month: "Aug", applied: 490, hired: 28 },
];

export const sourceBreakdown = [
  { name: "LinkedIn", value: 42 },
  { name: "Referral", value: 23 },
  { name: "Company Site", value: 15 },
  { name: "Indeed", value: 12 },
  { name: "GitHub", value: 8 },
];

export const departmentHiring = [
  { dept: "Engineering", open: 14, filled: 8 },
  { dept: "Design", open: 5, filled: 3 },
  { dept: "Product", open: 7, filled: 4 },
  { dept: "Data", open: 6, filled: 5 },
  { dept: "Sales", open: 9, filled: 6 },
  { dept: "Marketing", open: 4, filled: 2 },
];
