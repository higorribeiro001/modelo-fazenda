"use client"

import { DataTableTroughs } from "@/components/DataTableTrough";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { farmItem, farmsFilteringItem } from "@/services/farms";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Wheat } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const cochoResultSchema = z.object({
    id: z.string(),
    fazenda: z.string(),
    cocho: z.string(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const cochosResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(cochoResultSchema),
});

export default function Trough() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [cochoFilters, setCochoFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: cochosData, isLoading: isLoadingTrough } = useQuery({
      queryKey: ["cocho", cochoFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await farmItem(searchTerm)
              : await farmsFilteringItem(cochoFilters.currentPage, cochoFilters.uf.value, cochoFilters.city.value, cochoFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return cochosResponseSchema.parse(rawData);
      },
  });

  const columnsTrough: ColumnDef<TroughResult>[] = [
      {
          header: "Fazenda",
          accessorKey: "fazenda"
      },
      {
          header: "Cocho",
          accessorKey: "cocho"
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
    <Base title="COCHOS" icon={<Wheat size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableTroughs<TroughResult>
                title="Lista de Cochos"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={cochosData?.results || []}
                columns={columnsTrough}
                isLoading={isLoadingTrough}
                pages={Math.ceil((cochosData?.count || 0) / 10)}
                currentPage={cochoFilters.currentPage}
                handleCurrentPage={(page) => setCochoFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

