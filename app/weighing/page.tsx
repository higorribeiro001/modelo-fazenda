"use client"

import { DataTableWeighings } from "@/components/DataTableWeighings";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { weighingItem, weighingsFilteringItem } from "@/services/weighings";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Weight } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const WeighingResultSchema = z.object({
    id: z.string(),
    data_pesagem: z.string(),
    brinco: z.number(),
    total_kg: z.number(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const earringsResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(WeighingResultSchema),
});

export default function Weighing() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [weighingFilters, setWeighingFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: weighingsData, isLoading: isLoadingWeighings } = useQuery({
      queryKey: ["weighings", weighingFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await weighingItem(searchTerm)
              : await weighingsFilteringItem(weighingFilters.currentPage, weighingFilters.uf.value, weighingFilters.city.value, weighingFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return earringsResponseSchema.parse(rawData);
      },
  });

  const columnsWeighing: ColumnDef<WeighingResult>[] = [
      {
          header: "Data da Pesagem",
          accessorKey: "data_pesagem"
      },
      {
          header: "Brinco",
          accessorKey: "brinco"
      },
      {
          header: "Total (Kg)",
          accessorKey: "total_kg"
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
    <Base title="PESAGENS" icon={<Weight size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableWeighings<WeighingResult>
                title="Lista de Pesagens"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={weighingsData?.results || []}
                columns={columnsWeighing}
                isLoading={isLoadingWeighings}
                pages={Math.ceil((weighingsData?.count || 0) / 10)}
                currentPage={weighingFilters.currentPage}
                handleCurrentPage={(page) => setWeighingFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

