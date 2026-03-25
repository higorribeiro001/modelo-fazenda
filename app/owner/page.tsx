"use client"

import { DataTableOwners } from "@/components/DataTableOwners";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ownerItem, ownersFilteringItem } from "@/services/owner";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Users } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const ownerResultSchema = z.object({
    id: z.string(),
    proprietario: z.string(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const ownersResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(ownerResultSchema),
});

export default function Owner() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [ownerFilters, setOwnerFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: ownersData, isLoading: isLoadingFarms } = useQuery({
      queryKey: ["owners", ownerFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await ownerItem(searchTerm)
              : await ownersFilteringItem(ownerFilters.currentPage, ownerFilters.uf.value, ownerFilters.city.value, ownerFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return ownersResponseSchema.parse(rawData);
      },
  });

  const columnsOrder: ColumnDef<OwnerResult>[] = [
      {
          header: "Proprietário",
          accessorKey: "proprietario"
      },
      {
          header: "Ações",
          id: "actions",
          cell: ({ row }) => {
              return (
                  <Button
                      size="sm"
                      variant="ghost"
                      className="text-green-600 hover:text-green-700 hover:bg-green-50"
                      // onClick={}
                  >
                      <Edit className="h-5 w-5" />
                  </Button>
              );
          },
      },
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchTerm(e.target.value);
      setCurrentPage(1);
  };

  return (
    <Base title="PROPRIETÁRIOS" icon={<Users size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableOwners<OwnerResult>
                title="Lista de Proprietários"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={ownersData?.results || []}
                columns={columnsOrder}
                isLoading={isLoadingFarms}
                pages={Math.ceil((ownersData?.count || 0) / 10)}
                currentPage={ownerFilters.currentPage}
                handleCurrentPage={(page) => setOwnerFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

