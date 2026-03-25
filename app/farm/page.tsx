"use client"

import { DataTableFarms } from "@/components/DataTableFarms";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { farmItem, farmsFilteringItem } from "@/services/farms";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Warehouse } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const farmResultSchema = z.object({
    id: z.string(),
    fazenda: z.string(),
    area_ha: z.number(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const farmsResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(farmResultSchema),
});

export default function Farm() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [farmFilters, setfarmFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: farmsData, isLoading: isLoadingFarms } = useQuery({
      queryKey: ["farms", farmFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await farmItem(searchTerm)
              : await farmsFilteringItem(farmFilters.currentPage, farmFilters.uf.value, farmFilters.city.value, farmFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return farmsResponseSchema.parse(rawData);
      },
  });

  const columnsOrder: ColumnDef<FarmResult>[] = [
      {
          header: "Fazenda",
          accessorKey: "fazenda"
      },
      {
          header: "Área (m²)",
          accessorKey: "area_ha"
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
    <Base title="FAZENDAS" icon={<Warehouse size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableFarms<FarmResult>
                title="Lista de Fazendas"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={farmsData?.results || []}
                columns={columnsOrder}
                isLoading={isLoadingFarms}
                pages={Math.ceil((farmsData?.count || 0) / 10)}
                currentPage={farmFilters.currentPage}
                handleCurrentPage={(page) => setfarmFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

