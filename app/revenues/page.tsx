"use client"

import { DataTableRevenues } from "@/components/DataTableRevenues";
import { Base } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { revenueItem, revenuesFilteringItem } from "@/services/revenues";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Wallet } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const revenueResultSchema = z.object({
    id: z.string(),
    data_registro: z.string(),
    fazenda: z.string(),
    conta: z.string(),
    nota_fiscal: z.string(),
    descricao: z.string(),
    numero_boleto: z.string(),
    data_vencimento: z.string(),
    data_pagamento: z.string(),
    valor_recebido: z.number(),
    valor_total: z.number(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

const revenueResponseSchema = z.object({
    count: z.number(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(revenueResultSchema),
});

export default function Revenue() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const [revenueFilters, setRevenueFilters] = useState({
      uf: { label: "Todos", value: "" },
      city: { label: "Todos", value: "" },
      timefarm: { label: "Todos", value: "" },
      representativeData: "",
      currentPage: 1,
  });

  const { data: revenuesData, isLoading: isLoadingRevenues } = useQuery({
      queryKey: ["revenues", revenueFilters, searchTerm, currentPage],
      queryFn: async () => {
          const rawData = searchTerm
              ? await revenueItem(searchTerm)
              : await revenuesFilteringItem(revenueFilters.currentPage, revenueFilters.uf.value, revenueFilters.city.value, revenueFilters.representativeData);

          if (!rawData) {
              return { count: 0, results: [], next: null, previous: null };
          }
          return revenueResponseSchema.parse(rawData);
      },
  });

  const columnsRevenue: ColumnDef<RevenueResult>[] = [
      {
          header: "Data do Registro",
          accessorKey: "data_registro"
      },
      {
          header: "Fazenda",
          accessorKey: "fazenda"
      },
      {
          header: "Conta",
          accessorKey: "conta"
      },
      {
          header: "Nota Fiscal",
          accessorKey: "nota_fiscal"
      },
      {
          header: "Descrição",
          accessorKey: "descricao"
      },
      {
          header: "N° Boleto",
          accessorKey: "numero_boleto"
      },
      {
          header: "Data de Vencimento",
          accessorKey: "data_vencimento"
      },
      {
          header: "Data de Pagamento",
          accessorKey: "data_pagamento"
      },
      {
          header: "Valor Recebido (R$)",
          accessorKey: "valor_recebido"
      },
      {
          header: "Valor Total (R$)",
          accessorKey: "valor_total"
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
    <Base title="RECEITAS" icon={<Wallet size={22} />}>
      <div className="flex flex-col justify-start w-full max-w-full py-4 min-h-140 gap-4">
        <div className="flex flex-col p-4 rounded-md shadow-sm w-full bg-background-secondary gap-2">
            <DataTableRevenues<RevenueResult>
                title="Lista de Receitas"
                handleSearch={(e) => {
                    handleSearch(e);
                }}
                rows={revenuesData?.results || []}
                columns={columnsRevenue}
                isLoading={isLoadingRevenues}
                pages={Math.ceil((revenuesData?.count || 0) / 10)}
                currentPage={revenueFilters.currentPage}
                handleCurrentPage={(page) => setRevenueFilters(prev => ({ ...prev, currentPage: page }))}
            />
        </div>
      </div>
    </Base>
  );
}

