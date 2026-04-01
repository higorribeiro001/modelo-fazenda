"use client"

import React from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "../ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { postEarringWriteoff } from "@/services/earringBaixa";
import { earringsItensFormat } from "@/services/earrings";
import { farmsItensFormat } from "@/services/farms";

interface DataTableEarringWriteoffsProps<TData> {
  title: string;
  rows: TData[];
  columns: ColumnDef<TData, unknown>[];
  isLoading: boolean;
  pages: number;
  currentPage: number;
  handleCurrentPage: (page: number) => void;
  handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const NONE = "__none__";

const writeoffSchema = z.object({
  brinco: z.string().min(1, "Selecione o brinco"),
  data: z.date(),
  fazenda: z.string().optional(),
  lote: z.string().optional(),
  motivo_baixa: z.string().optional(),
  descricao: z.string().optional(),
  kg_saida: z.number().optional(),
  valor_saida: z.number().optional(),
});

type WriteoffFormValues = z.infer<typeof writeoffSchema>;

export const DataTableEarringWriteoffs = <TData,>({
  rows,
  columns,
  isLoading,
  pages,
  currentPage,
  handleCurrentPage,
  handleSearch,
}: DataTableEarringWriteoffsProps<TData>) => {
  const queryClient = useQueryClient();
  const { data: earringOptions = [] } = useQuery({
    queryKey: ["earrings-format"],
    queryFn: earringsItensFormat,
  });
  const { data: farmOptions = [] } = useQuery({
    queryKey: ["farms-format"],
    queryFn: farmsItensFormat,
  });

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const form = useForm<WriteoffFormValues>({
    resolver: zodResolver(writeoffSchema),
    defaultValues: {
      brinco: "",
      data: new Date(),
      fazenda: "",
      lote: "",
      motivo_baixa: "",
      descricao: "",
      kg_saida: undefined,
      valor_saida: undefined,
    },
  });

  async function onSubmit(data: WriteoffFormValues) {
    try {
      await postEarringWriteoff({
        brinco: data.brinco,
        data: format(data.data, "yyyy-MM-dd"),
        fazenda: data.fazenda?.trim() || null,
        lote: data.lote?.trim() || null,
        motivo_baixa: data.motivo_baixa?.trim() || null,
        descricao: data.descricao?.trim() || null,
        kg_saida:
          data.kg_saida !== undefined && !Number.isNaN(data.kg_saida)
            ? data.kg_saida
            : null,
        valor_saida:
          data.valor_saida !== undefined && !Number.isNaN(data.valor_saida)
            ? data.valor_saida
            : null,
      });
      toast.success("Baixa de brinco registrada.");
      form.reset({
        brinco: "",
        data: new Date(),
        fazenda: "",
        lote: "",
        motivo_baixa: "",
        descricao: "",
        kg_saida: undefined,
        valor_saida: undefined,
      });
      await queryClient.invalidateQueries({ queryKey: ["earring-writeoffs"] });
    } catch {
      toast.error("Não foi possível registrar a baixa (brinco já baixado ou dados inválidos).");
    }
  }

  return (
    <div className="space-y-4 w-full">
      {handleSearch && (
        <div className="flex flex-row w-full gap-3">
          <div className="w-full relative">
            <Search className="absolute left-2.5 top-2.5 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por motivo, descrição, lote ou n° do brinco..."
              className="pl-8"
              onChange={handleSearch}
            />
          </div>
          <Sheet>
            <SheetTrigger className="bg-primary text-background-secondary rounded px-4 shadow hover:bg-blue-500 cursor-pointer uppercase">
              Cadastrar baixa
            </SheetTrigger>
            <SheetContent className="h-full overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="uppercase">Baixa de brinco</SheetTitle>
                <form id="form-baixa-brinco" className="py-8 h-full" onSubmit={form.handleSubmit(onSubmit)}>
                  <FieldGroup>
                    <Controller
                      name="brinco"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Brinco cadastrado</FieldLabel>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger aria-invalid={fieldState.invalid} className="min-w-[120px]">
                              <SelectValue placeholder="Selecione o brinco" />
                            </SelectTrigger>
                            <SelectContent position="item-aligned">
                              {earringOptions.map((opt) => (
                                <SelectItem key={String(opt.value)} value={String(opt.value)}>
                                  Brinco {String(opt.label)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="data"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Data da baixa</FieldLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                data-empty={!field.value}
                                className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                              >
                                {field.value ? format(field.value, "PPP") : <span>Selecione a data</span>}
                                <ChevronDownIcon />
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                defaultMonth={field.value}
                              />
                            </PopoverContent>
                          </Popover>
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="fazenda"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Fazenda</FieldLabel>
                          <Select
                            value={field.value && field.value !== "" ? field.value : NONE}
                            onValueChange={(v) => field.onChange(v === NONE ? "" : v)}
                          >
                            <SelectTrigger aria-invalid={fieldState.invalid} className="min-w-[120px]">
                              <SelectValue placeholder="Opcional" />
                            </SelectTrigger>
                            <SelectContent position="item-aligned">
                              <SelectItem value={NONE}>Nenhuma</SelectItem>
                              <SelectSeparator />
                              {farmOptions.map((opt) => (
                                <SelectItem key={String(opt.value)} value={String(opt.value)}>
                                  {String(opt.label)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="lote"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Lote</FieldLabel>
                          <Input {...field} placeholder="Opcional" autoComplete="off" />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="motivo_baixa"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Motivo da baixa</FieldLabel>
                          <Input {...field} placeholder="Opcional" autoComplete="off" />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="descricao"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Descrição</FieldLabel>
                          <textarea
                            {...field}
                            rows={3}
                            placeholder="Opcional"
                            className={cn(
                              "w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none md:text-sm dark:bg-input/30",
                              "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
                              "aria-invalid:border-destructive"
                            )}
                          />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="kg_saida"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Peso saída (kg)</FieldLabel>
                          <Input
                            type="number"
                            step="0.01"
                            aria-invalid={fieldState.invalid}
                            placeholder="Opcional"
                            value={field.value ?? ""}
                            onChange={(e) => {
                              const v = e.target.value;
                              field.onChange(v === "" ? undefined : Number(v));
                            }}
                          />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                    <Controller
                      name="valor_saida"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel>Valor saída (R$)</FieldLabel>
                          <Input
                            type="number"
                            step="0.01"
                            aria-invalid={fieldState.invalid}
                            placeholder="Opcional"
                            value={field.value ?? ""}
                            onChange={(e) => {
                              const v = e.target.value;
                              field.onChange(v === "" ? undefined : Number(v));
                            }}
                          />
                          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                      )}
                    />
                  </FieldGroup>
                </form>
                <Field className="mt-8 w-full justify-between" orientation="horizontal">
                  <Button type="button" variant="outline" onClick={() => form.reset()}>
                    Resetar
                  </Button>
                  <Button type="submit" form="form-baixa-brinco">
                    Enviar
                  </Button>
                </Field>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      )}

      <div className="rounded-md border bg-background-secondary overflow-hidden">
        <Table>
          <TableHeader className="bg-primary hover:bg-primary">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent border-none">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="text-background-secondary font-bold h-12">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" /> Carregando baixas...
                  </div>
                </TableCell>
              </TableRow>
            ) :       rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className={cn("transition-colors", "hover:bg-muted/50")}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                  Nenhuma baixa encontrada.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {pages > 0 && (
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCurrentPage?.(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-sm font-medium">
            Página {currentPage} de {pages}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCurrentPage?.(currentPage + 1)}
            disabled={currentPage === pages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
};
