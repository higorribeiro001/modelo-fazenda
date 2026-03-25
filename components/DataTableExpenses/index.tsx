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
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "../ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"

interface SimpleOption {
    label: string;
    value: string;
}


interface DataTableExpensesProps<TData> {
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

const expenseSchema = z.object({
    id: z.string().nullable(),
    data_registro: z.date(),
    fazenda: z.string().min(1, "A fazenda é obrigatória"),
    conta: z.string().min(1, "A conta é obrigatória"),
    nota_fiscal: z.string().min(1, "O número da nota fiscal é obrigatório"),
    descricao: z.string().min(1, "A descrição é obrigatória"),
    observacao: z.string().min(1, "A observação é obrigatória"),
    numero_boleto: z.string().min(1, "O número do boleto é obrigatório"),
    data_vencimento: z.date(),
    data_pagamento: z.date(),
    valor_total: z.number(),
    valor_pago: z.number(),
}).passthrough(); // O passthrough permite que outros campos da API passem sem erro

export const DataTableExpenses = <TData,>({
    rows,
    columns,
    isLoading,
    pages,
    currentPage,
    handleCurrentPage,
    handleSearch,
}: DataTableExpensesProps<TData>) => {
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

    const form = useForm<z.infer<typeof expenseSchema>>({
        resolver: zodResolver(expenseSchema),
        defaultValues: {
            id: null,
            data_registro: new Date(),
            fazenda: "",
            conta: "",
            nota_fiscal: "",
            descricao: "",
            numero_boleto: "",
            data_vencimento: new Date(),
            data_pagamento: new Date(),
            valor_total: 0,
            valor_pago: 0,
        },
    });

    function onSubmit(data: z.infer<typeof expenseSchema>) {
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
                            placeholder="Nome da fazenda..."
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
                        <SheetContent className="h-full overflow-y-auto">
                            <SheetHeader>
                                <SheetTitle className="uppercase">Cadastrar Despesa</SheetTitle>
                                <form id="form-rhf-demo" className="py-8 h-full" onSubmit={form.handleSubmit(onSubmit)}>
                                    <FieldGroup>
                                        <Controller
                                            name="data_registro"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-data-registro">
                                                        Data de registro
                                                    </FieldLabel>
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
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="fazenda"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-fazenda">
                                                        Fazenda
                                                    </FieldLabel>
                                                    <Select
                                                        name={field.name}
                                                        value={field.value}
                                                        onValueChange={field.onChange}
                                                    >
                                                        <SelectTrigger
                                                            id="form-rhf-select-language"
                                                            aria-invalid={fieldState.invalid}
                                                            className="min-w-[120px]"
                                                        >
                                                            <SelectValue placeholder="Select" />
                                                        </SelectTrigger>
                                                        <SelectContent position="item-aligned">
                                                            <SelectItem value="auto">Auto</SelectItem>
                                                        <SelectSeparator />
                                                            {/* {spokenLanguages.map((language) => (
                                                                <SelectItem key={language.value} value={language.value}>
                                                                {language.label}
                                                                </SelectItem>
                                                            ))} */}
                                                        </SelectContent>
                                                    </Select>
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="conta"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-conta">
                                                        Conta
                                                    </FieldLabel>
                                                    <Select
                                                        name={field.name}
                                                        value={field.value}
                                                        onValueChange={field.onChange}
                                                    >
                                                        <SelectTrigger
                                                            id="form-rhf-select-language"
                                                            aria-invalid={fieldState.invalid}
                                                            className="min-w-[120px]"
                                                        >
                                                            <SelectValue placeholder="Select" />
                                                        </SelectTrigger>
                                                        <SelectContent position="item-aligned">
                                                            <SelectItem value="auto">Auto</SelectItem>
                                                        <SelectSeparator />
                                                            {/* {spokenLanguages.map((language) => (
                                                                <SelectItem key={language.value} value={language.value}>
                                                                {language.label}
                                                                </SelectItem>
                                                            ))} */}
                                                        </SelectContent>
                                                    </Select>
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="nota_fiscal"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-nf">
                                                        N° da nota fiscal
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-nf"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o número da nota fiscal..."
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
                                                        {field.name}
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-descricao"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite a descrição..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="observacao"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-observacao">
                                                        {field.name}
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-observacao"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite a observação..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="numero_boleto"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-numero-boleto">
                                                        N° do boleto
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-numero-boleto"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o número do boleto..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="data_vencimento"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-data-vencimento">
                                                        Data de vencimento
                                                    </FieldLabel>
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
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="data_pagamento"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-data-pagamento">
                                                        Data de pagamento
                                                    </FieldLabel>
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
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="valor_total"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-valor-total">
                                                        Valor total (R$)
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-valor-total"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o valor total..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="valor_pago"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-valor-pago">
                                                        Valor pago (R$)
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-valor-pago"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o valor pago..."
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
                                        <Loader2 className="h-5 w-5 animate-spin" /> Carregando despesas...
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
                                    ❌ Nenhuma despesa encontrada.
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