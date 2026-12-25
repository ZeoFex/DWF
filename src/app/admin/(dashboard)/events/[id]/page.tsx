import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin";
import { DataTable } from "@/components/admin/DataTable";
import { EventForm } from "@/components/admin/EventForm";
import { prisma } from "@/lib/db";

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminEventEditPage({ params }: PageProps) {
  const { id } = await params;
  const event = await prisma.event.findUnique({
    where: { id },
    include: { registrations: { orderBy: { createdAt: "desc" } } },
  });
  if (!event) notFound();

  return (
    <div>
      <PageHeader title="Edit event" description={event.title} />
      <EventForm event={event} />
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold">
          Registrations ({event.registrations.length})
        </h2>
        <DataTable
          data={event.registrations}
          keyExtractor={(row) => row.id}
          emptyMessage="Nobody has registered yet."
          columns={[
            { key: "name", header: "Name", cell: (row) => row.fullName },
            { key: "email", header: "Email", cell: (row) => row.email },
            { key: "phone", header: "Phone", cell: (row) => row.phone ?? "Not given" },
            {
              key: "notes",
              header: "Notes",
              cell: (row) => (
                <span className="whitespace-pre-line">{row.message}</span>
              ),
            },
          ]}
        />
      </section>
    </div>
  );
}
