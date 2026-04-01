"use client";

import { DataTableOwners } from "@/components/DataTableOwners";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ownersFilteringItem } from "@/services/owner";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Users } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const ownerResultSchema = z
  .object({
    id: z.string(),
    proprietario: z.string(),
  })
  .passthrough();

const ownersResponseSchema = z.object({
  count: z.number(),
  next: z.string().nullable().optional(),
  previous: z.string().nullable().optional(),
  results: z.array(ownerResultSchema),
});

type OwnerResult = z.infer<typeof ownerResultSchema>;

export default function Owner() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data: ownersData, isLoading } = useQuery({
    queryKey: ["owners", searchTerm, currentPage],
    queryFn: async () => {
      const rawData = await ownersFilteringItem({
        page: currentPage,
        proprietario: searchTerm || undefined,
      });

      if (!rawData) {
        return { count: 0, results: [], next: null, previous: null };
      }

      return ownersResponseSchema.parse(rawData);
    },
  });

  const columnsOrder: ColumnDef<OwnerResult>[] = [
    {
      header: "Proprietário",
      accessorKey: "proprietario",
    },
    {
      header: "Ações",
      id: "actions",
      cell: () => (
        <Button
          size="sm"
          variant="ghost"
          className="text-green-600 hover:text-green-700 hover:bg-green-50"
        >
          <Edit className="h-5 w-5" />
        </Button>
      ),
    },
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <Base title="PROPRIETÁRIOS" icon={<Users size={22} />}>
      <div className="flex flex-col w-full py-4 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
          <DataTableOwners<OwnerResult>
            title="Lista de Proprietários"
            handleSearch={handleSearch}
            rows={ownersData?.results || []}
            columns={columnsOrder}
            isLoading={isLoading}
            pages={Math.ceil((ownersData?.count || 0) / 10)}
            currentPage={currentPage}
            handleCurrentPage={setCurrentPage}
          />
        </div>
      </div>
    </Base>
  );
}