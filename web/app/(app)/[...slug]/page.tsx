import { ComingSoon } from "@/components/shared/coming-soon";

const phaseMap: Record<string, { title: string; phase: string }> = {
  students: { title: "Students Module", phase: "Phase 3" },
  teachers: { title: "Teachers Module", phase: "Phase 4" },
  batches: { title: "Batches & Classes", phase: "Phase 5" },
  classes: { title: "Classes & Sections", phase: "Phase 5" },
  attendance: { title: "Attendance", phase: "Phase 6" },
  fees: { title: "Fees & Accounting", phase: "Phase 7" },
  tests: { title: "Exams & Results", phase: "Phase 8" },
  exams: { title: "Exams & Results", phase: "Phase 8" },
  crm: { title: "Admissions CRM", phase: "Phase 3" },
  admissions: { title: "Admissions", phase: "Phase 3" },
  communication: { title: "Communication Hub", phase: "Phase 11" },
  announcements: { title: "Announcements", phase: "Phase 11" },
  ai: { title: "AI Insights", phase: "Phase 11" },
  reports: { title: "Reports & Analytics", phase: "Phase 11" },
  settings: { title: "Settings", phase: "Phase 10" },
  profile: { title: "My Profile", phase: "Phase 10" },
  transport: { title: "Transport", phase: "Phase 11" },
  library: { title: "Library", phase: "Phase 11" },
};

function titleize(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const key = slug[slug.length - 1] ?? slug[0];
  const match = phaseMap[key];

  return (
    <ComingSoon
      title={match?.title ?? titleize(key)}
      phase={match?.phase}
    />
  );
}
