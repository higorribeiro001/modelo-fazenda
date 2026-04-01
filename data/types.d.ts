interface BaseProps {
    children: ReactNode;
    title: string;
    icon: ReactNode;
}

interface FarmResult {
    id: string;
    fazenda: string;
    area_ha: number;
    data_criacao?: string;
    data_edicao?: string;
}

interface OwnerResult {
    id: string;
    proprietario: string;
    data_criacao?: string;
    data_edicao?: string;
}

interface EarringResult {
    id: string;
    brinco: number;
    proprietario?: string;
    fazenda?: string;
    lote?: string | null;
    sexo: string;
    raca?: string | null;
    data_entrada: string;
    kg_entrada?: number | null;
    valor_entrada: number;
    data_criacao?: string;
    data_edicao?: string;
}

interface EarringWriteoffResult {
    id: string;
    brinco: number;
    data: string;
    fazenda?: string;
    lote?: string | null;
    motivo_baixa?: string | null;
    descricao?: string | null;
    kg_saida?: number | null;
    valor_saida?: number | null;
    data_criacao?: string;
    data_edicao?: string;
}

interface WeighingResult {
    id: string;
    data_pesagem: string;
    brinco: number;
    total_kg: number;
    data_criacao?: string;
    data_edicao?: string;
}

interface TroughResult {
    id: string;
    fazenda: string;
    cocho: string;
    data_criacao?: string;
    data_edicao?: string;
}

interface TroughInspectionResult {
    id: string;
    data_inspecao: string;
    fazenda: string;
    cocho: string;
    classificacao: string;
    foto_antes: string;
    foto_depois: string;
    observacao: string;
    data_criacao?: string;
    data_edicao?: string;
}

interface FarmsInterface {
    next: string;
    results: FarmInterface[];
    previous: string;
    count: number;
}

interface ChartAccountResult {
    id: string;
    tipo: string;
    grupo: string;
    descricao: string;
    data_criacao?: string;
    data_edicao?: string;
}

interface RevenueResult {
    id: string;
    data_registro: string;
    fazenda: string;
    conta: string;
    nota_fiscal: string;
    descricao: string;
    numero_boleto: string;
    data_vencimento: string;
    data_pagamento: string;
    valor_recebido: number;
    valor_total: number;
    data_criacao?: string;
    data_edicao?: string;
}

interface ExpenseResult {
    id: string;
    data_registro: string;
    fazenda: string;
    conta: string;
    nota_fiscal: string;
    descricao: string;
    observacao: string;
    numero_boleto: string;
    data_vencimento: string;
    data_pagamento: string;
    valor_total: number;
    valor_pago: number;
    data_criacao?: string;
    data_edicao?: string;
}

type FarmInterface = FarmResult

type EarringInterface = EarringResult

type EarringWriteoffInterface = EarringWriteoffResult

interface EarringsInterface {
    next: string;
    results: EarringInterface[];
    previous: string;
    count: number;
}

interface EarringWriteoffsInterface {
    next: string;
    results: EarringWriteoffInterface[];
    previous: string;
    count: number;
}

interface OwnersInterface {
    next: string;
    results: OwnerInterface[];
    previous: string;
    count: number;
}

interface TroughsInterface {
    next: string;
    results: TroughInterface[];
    previous: string;
    count: number;
}

interface TroughsInspectionInterface {
    next: string;
    results: TroughInspectionInterface[];
    previous: string;
    count: number;
}

interface WeighingsInterface {
    next: string;
    results: WeighingInterface[];
    previous: string;
    count: number;
}

interface ChartAccountsInterface {
    next: string;
    results: ChartAccountInterface[];
    previous: string;
    count: number;
}

interface RevenuesInterface {
    next: string;
    results: RevenueInterface[];
    previous: string;
    count: number;
}

interface ExpensesInterface {
    next: string;
    results: ExpenseInterface[];
    previous: string;
    count: number;
}

type OwnerInterface = OwnerResult

type TroughInterface = TroughResult

type TroughInspectionInterface = TroughInspectionResult

type WeighingInterface = WeighingResult

type ChartAccountInterface = ChartAccountResult

type RevenueInterface = RevenueResult

type ExpenseInterface = ExpenseResult

interface StatusResponse { response: { status: number; } }