"use client"

import { DataTableEarringWriteoffs } from "@/components/DataTableEarringWriteoffs";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { earringWriteoffItem, earringWriteoffsFilteringItem } from "@/services/earringBaixa";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, TagIcon } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const writeoffResultSchema = z
  .object({
    id: z.string(),
    brinco: z.number(),
    data: z.string(),
    fazenda: z.string().optional(),
    lote: z.string().nullable().optional(),
    motivo_baixa: z.string().nullable().optional(),
    descricao: z.string().nullable().optional(),
    kg_saida: z.number().nullable().optional(),
    valor_saida: z.number().nullable().optional(),
  })
  .passthrough();

const writeoffResponseSchema = z.object({
  count: z.number(),
  next: z.string().nullable().optional(),
  previous: z.string().nullable().optional(),
  results: z.array(writeoffResultSchema),
});

export default function EarringWriteoffPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["earring-writeoffs", searchTerm, currentPage],
    queryFn: async () => {
      const rawData = searchTerm
        ? await earringWriteoffItem(searchTerm)
        : await earringWriteoffsFilteringItem({ page: currentPage });

      if (!rawData) {
        return { count: 0, results: [], next: null, previous: null };
      }
      return writeoffResponseSchema.parse(rawData);
    },
  });

  const columns: ColumnDef<EarringWriteoffResult>[] = [
    { header: "Brinco", accessorKey: "brinco" },
    { header: "Data", accessorKey: "data" },
    { header: "Fazenda", accessorKey: "fazenda" },
    { header: "Lote", accessorKey: "lote" },
    { header: "Motivo", accessorKey: "motivo_baixa" },
    { header: "Descrição", accessorKey: "descricao" },
    { header: "Kg saída", accessorKey: "kg_saida" },
    { header: "Valor saída", accessorKey: "valor_saida" },
    {
      header: "Ações",
      id: "actions",
      cell: () => (
        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700 hover:bg-green-50">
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
    <Base title="BAIXA DE BRINCOS" icon={<TagIcon size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
          <DataTableEarringWriteoffs<EarringWriteoffResult>
            title="Baixas registradas"
            handleSearch={handleSearch}
            rows={data?.results || []}
            columns={columns}
            isLoading={isLoading}
            pages={Math.ceil((data?.count || 0) / 10)}
            currentPage={currentPage}
            handleCurrentPage={(page) => setCurrentPage(page)}
          />
        </div>
      </div>
    </Base>
  );
}
