import { notFound } from "next/navigation";

import { BatchDetail } from "@/components/batches/batch-detail";
import { getBatchById } from "@/lib/mock-groups";

export default async function BatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const batch = getBatchById(id);
  if (!batch) notFound();
  return <BatchDetail batch={batch} />;
}
