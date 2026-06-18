import { notFound } from "next/navigation";

import { StudentDetail } from "@/components/students/student-detail";
import { getStudentById } from "@/lib/mock-students";

export default async function CoachingStudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const student = getStudentById(id);
  if (!student) notFound();
  return <StudentDetail student={student} base="/coaching" />;
}
