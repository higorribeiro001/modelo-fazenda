"use client"

import { DataTableChartAccount } from "@/components/DataTableChartAccount";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { farmItem, farmsFilteringItem } from "@/services/farms";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { BookOpen, Edit } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const chartAccountResultSchema = z.object({
    id: z.string(),
    tipo: z.string(),
    grupo: z.string(),
    descricao: z.string(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const chartAccountResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(chartAccountResultSchema),
});

export default function Trough() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [chartAccountFilters, setChartAccountFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: chartAccountData, isLoading: isLoadingChartAccount } = useQuery({
      queryKey: ["chartAccount", chartAccountFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await farmItem(searchTerm)
              : await farmsFilteringItem(chartAccountFilters.currentPage, chartAccountFilters.uf.value, chartAccountFilters.city.value, chartAccountFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return chartAccountResponseSchema.parse(rawData);
      },
  });

  const columnsChartAccount: ColumnDef<ChartAccountResult>[] = [
      {
          header: "Tipo",
          accessorKey: "tipo"
      },
      {
          header: "Grupo",
          accessorKey: "grupo"
      },
      {
          header: "Descrição",
          accessorKey: "descricao"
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
    <Base title="PLANO DE CONTAS" icon={<BookOpen size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableChartAccount<ChartAccountResult>
                title="Lista de Plano de Contas"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={chartAccountData?.results || []}
                columns={columnsChartAccount}
                isLoading={isLoadingChartAccount}
                pages={Math.ceil((chartAccountData?.count || 0) / 10)}
                currentPage={chartAccountFilters.currentPage}
                handleCurrentPage={(page) => setChartAccountFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

