"use client"

import { DataTableTroughInspection } from "@/components/DataTableTroughInspection";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { earringItem, earringsFilteringItem } from "@/services/earrings";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { ClipboardCheck, Edit } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const inspectionResultSchema = z.object({
    id: z.string(),
    data_inspecao: z.string(),
    fazenda: z.string(),
    cocho: z.string(),
    classificacao: z.string(),
    foto_antes: z.string(),
    foto_depois: z.string(),
    observacao: z.string(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const inspectionsResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(inspectionResultSchema),
});

export default function TroughInspection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [inspectionFilters, setInspectionFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: inspectionsData, isLoading: isLoadingInspections } = useQuery({
      queryKey: ["troughInspection", inspectionFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await earringItem(searchTerm)
              : await earringsFilteringItem(inspectionFilters.currentPage, inspectionFilters.uf.value, inspectionFilters.city.value, inspectionFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return inspectionsResponseSchema.parse(rawData);
      },
  });

  const columnsInspection: ColumnDef<TroughInspectionResult>[] = [
        {
          header: "Data da Inspeção",
          accessorKey: "data_inspecao"
      },
      {
          header: "Fazenda",
          accessorKey: "fazenda"
      },
      {
          header: "Cocho",
          accessorKey: "cocho"
      },
      {
          header: "Classificação",
          accessorKey: "classificacao"
      },
      {
          header: "Observacao",
          accessorKey: "observacao"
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
    <Base title="Inspeção de Cochos" icon={<ClipboardCheck size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableTroughInspection<TroughInspectionResult>
                title="Lista de Inspeções"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={inspectionsData?.results || []}
                columns={columnsInspection}
                isLoading={isLoadingInspections}
                pages={Math.ceil((inspectionsData?.count || 0) / 10)}
                currentPage={inspectionFilters.currentPage}
                handleCurrentPage={(page) => setInspectionFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

