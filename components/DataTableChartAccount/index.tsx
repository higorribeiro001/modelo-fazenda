"use client"

import React from "react";
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    ColumnDef
} from "@tanstack/react-table";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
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
} from "@/components/ui/field"
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

interface SimpleOption {
    label: string;
    value: string;
}


interface DataTableChartAccountProps<TData> {
    title: string;
    rows: TData[];
    columns: ColumnDef<TData, unknown>[];
    isLoading: boolean;
    pages: number;
    currentPage: number;
    handleCurrentPage: (page: number) => void;
    handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;


    monthFilter?: boolean;
    valueMonthFilter?: string;
    funcMonthFilter?: (e: React.ChangeEvent<HTMLSelectElement>) => void;

    timeOrder?: SimpleOption;
    setTimeOrder?: (val: SimpleOption) => void;
}

const troughSchema = z.object({
    id: z.string().nullable(),
    tipo: z.string().min(1, "O campo tipo é obrigatório"),
    grupo: z.string().min(1, "O campo grupo é obrigatório"),
    descricao: z.string().min(1, "O campo descrição é obrigatório"),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

export const DataTableChartAccount = <TData,>({
    rows,
    columns,
    isLoading,
    pages,
    currentPage,
    handleCurrentPage,
    handleSearch,
}: DataTableChartAccountProps<TData>) => {
    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data: rows,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    const checkIsOld = (dateStr?: string) => {
        if (!dateStr) return false;
        const orderDate = new Date(dateStr);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - orderDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 30;
    };

    const form = useForm<z.infer<typeof troughSchema>>({
        resolver: zodResolver(troughSchema),
        defaultValues: {
            id: null,
            tipo: "",
            grupo: "",
            descricao: "",
        },
    });

    function onSubmit(data: z.infer<typeof troughSchema>) {
        toast("Você enviou os seguintes valores:", {
        description: (
            <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
            </pre>
        ),
        position: "bottom-right",
        classNames: {
            content: "flex flex-col gap-2",
        },
        style: {
            "--border-radius": "calc(var(--radius)  + 4px)",
        } as React.CSSProperties,
        })
    }

    return (
        <div className="space-y-4 w-full">
            {handleSearch && (
                <div className="flex flex-row w-full gap-3">
                    <div className="w-full relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 text-muted-foreground" />
                        <Input
                            placeholder="Tipo do plano de contas..."
                            className="pl-8"
                            onChange={handleSearch}
                        />
                    </div>

                    {/* {monthFilter && (
                        <select
                            className="flex h-10 w-40 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            value={valueMonthFilter}
                            onChange={(e) => funcMonthFilter?.(e)}
                        >
                            <option value="">Selecione o Mês</option>
                            <option value="1">Janeiro</option>
                            <option value="2">Fevereiro</option>
                            <option value="3">Março</option>
                            <option value="4">Abril</option>
                            <option value="5">Maio</option>
                            <option value="6">Junho</option>
                            <option value="7">Julho</option>
                            <option value="8">Agosto</option>
                            <option value="9">Setembro</option>
                            <option value="10">Outubro</option>
                            <option value="11">Novembro</option>
                            <option value="12">Dezembro</option>
                        </select>
                    )} */}
                    <Sheet>
                        <SheetTrigger className="bg-primary text-background-secondary rounded px-4 shadow hover:bg-blue-500 cursor-pointer uppercase">Cadastrar</SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle className="uppercase">Cadastrar Plano</SheetTitle>
                                <form id="form-rhf-demo" className="py-8" onSubmit={form.handleSubmit(onSubmit)}>
                                    <FieldGroup>
                                        <Controller
                                            name="tipo"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-tipo">
                                                        Tipo
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-tipo"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o tipo..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="grupo"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-grupo">
                                                        Grupo
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-grupo"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o grupo..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="descricao"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-descricao">
                                                        Descrição
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-descricao"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o descrição..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                    </FieldGroup>
                                </form>
                                <Field className="mt-8 w-full justify-between" orientation="horizontal">
                                    <Button type="button" variant="outline" onClick={() => form.reset()}>
                                        Resetar
                                    </Button>
                                    <Button type="submit" form="form-rhf-demo">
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
                                        <Loader2 className="h-5 w-5 animate-spin" /> Carregando planos...
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => {

                                const isOld = checkIsOld(
                                    (row.original as { data_validade?: string })?.data_validade
                                );

                                return (
                                    <TableRow
                                        key={row.id}
                                        className={cn(
                                            "transition-colors",
                                            isOld ? "bg-red-50 hover:bg-red-100/80" : "hover:bg-muted/50"
                                        )}
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <TableCell key={cell.id}>
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                                    ❌ Nenhum plano encontrado.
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