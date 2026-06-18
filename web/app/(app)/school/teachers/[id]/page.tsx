import { notFound } from "next/navigation";

import { TeacherDetail } from "@/components/teachers/teacher-detail";
import { getTeacherById } from "@/lib/mock-teachers";

export default async function SchoolTeacherDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const teacher = getTeacherById(id);
  if (!teacher) notFound();
  return <TeacherDetail teacher={teacher} base="/school" />;
}
