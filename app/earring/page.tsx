"use client"

import { DataTableEarrings } from "@/components/DataTableEarrings";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { earringItem, earringsFilteringItem } from "@/services/earrings";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, TagIcon } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const earringResultSchema = z.object({
    id: z.string(),
    brinco: z.number(),
    proprietario: z.string().optional(),
    fazenda: z.string().optional(),
    lote: z.string().nullable().optional(),
    sexo: z.string(),
    raca: z.string().nullable().optional(),
    data_entrada: z.string(),
    kg_entrada: z.number().nullable().optional(),
    valor_entrada: z.number(),
}).passthrough();

const earringsResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(earringResultSchema),
});

export default function Earring() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const { data: earringsData, isLoading: isLoadingEarrings } = useQuery({
      queryKey: ["earrings", searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await earringItem(searchTerm)
              : await earringsFilteringItem({ page: currentPage });

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return earringsResponseSchema.parse(rawData);
      },
  });

  const columnsEarring: ColumnDef<EarringResult>[] = [
      {
          header: "Brinco",
          accessorKey: "brinco"
      },
      {
          header: "Proprietário",
          accessorKey: "proprietario"
      },
      {
          header: "Fazenda",
          accessorKey: "fazenda"
      },
      {
          header: "Lote",
          accessorKey: "lote"
      },
      {
          header: "Sexo",
          accessorKey: "sexo"
      },
      {
          header: "Raça",
          accessorKey: "raca"
      },
      {
          header: "Data de Entrada",
          accessorKey: "data_entrada"
      },
      {
          header: "Kg de Entrada",
          accessorKey: "kg_entrada"
      },
      {
          header: "Valor de Entrada",
          accessorKey: "valor_entrada"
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
    <Base title="BRINCOS" icon={<TagIcon size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableEarrings<EarringResult>
                title="Lista de Brincos"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={earringsData?.results || []}
                columns={columnsEarring}
                isLoading={isLoadingEarrings}
                pages={Math.ceil((earringsData?.count || 0) / 10)}
                currentPage={currentPage}
                handleCurrentPage={(page) => setCurrentPage(page)}
            />
        </div>
      </div>
    </Base>
  );
}

