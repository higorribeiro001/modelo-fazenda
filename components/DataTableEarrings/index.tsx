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
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { postEarring } from "@/services/earrings";
import { farmsItensFormat } from "@/services/farms";
import { ownersItensFormat } from "@/services/owner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"

interface DataTableEarringsProps<TData> {
    title: string;
    rows: TData[];
    columns: ColumnDef<TData, unknown>[];
    isLoading: boolean;
    pages: number;
    currentPage: number;
    handleCurrentPage: (page: number) => void;
    handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const earringSchema = z.object({
    brinco: z.number().positive("Informe o número do brinco"),
    proprietario: z.string().optional(),
    fazenda: z.string().optional(),
    lote: z.string().optional(),
    sexo: z.string().min(1, "Selecione o sexo"),
    raca: z.string().optional(),
    data_entrada: z.date(),
    kg_entrada: z.number().optional(),
    valor_entrada: z.number(),
});

type EarringFormValues = z.infer<typeof earringSchema>;

const sexes = [
    {
        label: 'Masculino',
        value: 'Masculino',
    },
    {
        label: 'Feminino',
        value: 'Feminino',
    }
]

const NONE = "__none__";

export const DataTableEarrings = <TData,>({
    rows,
    columns,
    isLoading,
    pages,
    currentPage,
    handleCurrentPage,
    handleSearch,
}: DataTableEarringsProps<TData>) => {
    const queryClient = useQueryClient();
    const { data: farmOptions = [] } = useQuery({
        queryKey: ["farms-format"],
        queryFn: farmsItensFormat,
    });
    const { data: ownerOptions = [] } = useQuery({
        queryKey: ["owners-format"],
        queryFn: ownersItensFormat,
    });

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

    const form = useForm<EarringFormValues>({
        resolver: zodResolver(earringSchema),
        defaultValues: {
            brinco: 0,
            proprietario: "",
            fazenda: "",
            lote: "",
            sexo: "",
            raca: "",
            data_entrada: new Date(),
            kg_entrada: undefined,
            valor_entrada: 0,
        },
    });

    async function onSubmit(data: EarringFormValues) {
        try {
            await postEarring({
                brinco: data.brinco,
                sexo: data.sexo,
                data_entrada: format(data.data_entrada, "yyyy-MM-dd"),
                valor_entrada: data.valor_entrada,
                lote: data.lote?.trim() || null,
                raca: data.raca?.trim() || null,
                kg_entrada:
                    data.kg_entrada !== undefined && !Number.isNaN(data.kg_entrada)
                        ? data.kg_entrada
                        : null,
                fazenda: data.fazenda?.trim() || null,
                proprietario: data.proprietario?.trim() || null,
            });
            toast.success("Brinco cadastrado.");
            form.reset({
                brinco: 0,
                proprietario: "",
                fazenda: "",
                lote: "",
                sexo: "",
                raca: "",
                data_entrada: new Date(),
                kg_entrada: undefined,
                valor_entrada: 0,
            });
            await queryClient.invalidateQueries({ queryKey: ["earrings"] });
        } catch {
            toast.error("Não foi possível cadastrar o brinco.");
        }
    }

    return (
        <div className="space-y-4 w-full">
            {handleSearch && (
                <div className="flex flex-row w-full gap-3">
                    <div className="w-full relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 text-muted-foreground" />
                        <Input
                            placeholder="N° do brinco..."
                            className="pl-8"
                            onChange={handleSearch}
                        />
                    </div>

                    <Sheet>
                        <SheetTrigger className="bg-primary text-background-secondary rounded px-4 shadow hover:bg-blue-500 cursor-pointer uppercase">Cadastrar</SheetTrigger>
                        <SheetContent className="h-full overflow-y-auto">
                            <SheetHeader>
                                <SheetTitle className="uppercase">Cadastrar Brinco</SheetTitle>
                                <form id="form-rhf-demo" className="py-8 h-full" onSubmit={form.handleSubmit(onSubmit)}>
                                    <FieldGroup>
                                        <Controller
                                            name="brinco"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-brinco">
                                                        N° do brinco
                                                    </FieldLabel>
                                                    <Input
                                                        id="form-rhf-demo-brinco"
                                                        type="number"
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o número do brinco..."
                                                        autoComplete="off"
                                                        value={field.value || ""}
                                                        onChange={(e) => {
                                                            const v = e.target.value;
                                                            field.onChange(v === "" ? 0 : Number(v));
                                                        }}
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="proprietario"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-proprietario">
                                                        Proprietário
                                                    </FieldLabel>
                                                    <Select
                                                        name={field.name}
                                                        value={field.value && field.value !== "" ? field.value : NONE}
                                                        onValueChange={(v) =>
                                                            field.onChange(v === NONE ? "" : v)
                                                        }
                                                    >
                                                        <SelectTrigger
                                                            id="form-rhf-owner"
                                                            aria-invalid={fieldState.invalid}
                                                            className="min-w-[120px]"
                                                        >
                                                            <SelectValue placeholder="Proprietário (opcional)" />
                                                        </SelectTrigger>
                                                        <SelectContent position="item-aligned">
                                                            <SelectItem value={NONE}>Nenhum</SelectItem>
                                                        <SelectSeparator />
                                                            {ownerOptions.map((opt) => (
                                                                <SelectItem
                                                                    key={String(opt.value)}
                                                                    value={String(opt.value)}
                                                                >
                                                                    {String(opt.label)}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="fazenda"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-proprietario">
                                                        Fazenda
                                                    </FieldLabel>
                                                    <Select
                                                        name={field.name}
                                                        value={field.value && field.value !== "" ? field.value : NONE}
                                                        onValueChange={(v) =>
                                                            field.onChange(v === NONE ? "" : v)
                                                        }
                                                    >
                                                        <SelectTrigger
                                                            id="form-rhf-farm"
                                                            aria-invalid={fieldState.invalid}
                                                            className="min-w-[120px]"
                                                        >
                                                            <SelectValue placeholder="Fazenda (opcional)" />
                                                        </SelectTrigger>
                                                        <SelectContent position="item-aligned">
                                                            <SelectItem value={NONE}>Nenhuma</SelectItem>
                                                        <SelectSeparator />
                                                            {farmOptions.map((opt) => (
                                                                <SelectItem
                                                                    key={String(opt.value)}
                                                                    value={String(opt.value)}
                                                                >
                                                                    {String(opt.label)}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="lote"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-brinco">
                                                        Lote
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-brinco"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o número do brinco..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="sexo"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-proprietario">
                                                        Sexo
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
                                                        <SelectSeparator />
                                                            {sexes.map((sex) => (
                                                                <SelectItem key={sex.value} value={sex.value}>
                                                                    {sex.label}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="raca"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-brinco">
                                                        Raça
                                                    </FieldLabel>
                                                    <Input
                                                        {...field}
                                                        id="form-rhf-demo-brinco"
                                                        value={field.value ?? ""}
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Digite o número do brinco..."
                                                        autoComplete="off"
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="data_entrada"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-brinco">
                                                        Data de entrada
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
                                            name="kg_entrada"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-brinco">
                                                        Peso de entrada (Kg)
                                                    </FieldLabel>
                                                    <Input
                                                        id="form-rhf-kg"
                                                        type="number"
                                                        step="0.01"
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="Opcional"
                                                        autoComplete="off"
                                                        value={field.value ?? ""}
                                                        onChange={(e) => {
                                                            const v = e.target.value;
                                                            field.onChange(v === "" ? undefined : Number(v));
                                                        }}
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="valor_entrada"
                                            control={form.control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor="form-rhf-demo-brinco">
                                                        Valor de entrada (R$)
                                                    </FieldLabel>
                                                    <Input
                                                        id="form-rhf-valor"
                                                        type="number"
                                                        step="0.01"
                                                        aria-invalid={fieldState.invalid}
                                                        placeholder="0,00"
                                                        autoComplete="off"
                                                        value={field.value ?? ""}
                                                        onChange={(e) => {
                                                            const v = e.target.value;
                                                            field.onChange(v === "" ? 0 : Number(v));
                                                        }}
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
                                        <Loader2 className="h-5 w-5 animate-spin" /> Carregando brincos...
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
                                    ❌ Nenhum brinco encontrado.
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