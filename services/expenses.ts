import { http } from "./http";

// ==========================
// ✅ FUNÇÕES ATIVAS (CORRETAS)
// ==========================

export async function expenses(page: number) {
  const response: { data: ExpensesInterface; status: number } = await http.get(
    `/despesas/?page=${page}`
  );
  return {
    ...response.data,
    results: (response.data.results || []).map((item) => {
      const raw = item as unknown as {
        fazenda?: string | { fazenda?: string };
        conta?: string | { descricao?: string };
      };
      return {
        ...item,
        fazenda:
          typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
        conta: typeof raw.conta === "string" ? raw.conta : raw.conta?.descricao ?? "",
      };
    }),
  };
}

export async function expense(id: string) {
  const response: { data: ExpenseInterface; status: number } = await http.get(
    `/despesas/${id}/`
  );
  return response.data;
}

export async function deleteExpense(id: string) {
  const response: { data: ExpenseInterface; status: number } = await http.delete(
    `/despesas/${id}/`
  );
  return response;
}

export async function postExpense(payload: {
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
}) {
  const response: { data: ExpenseInterface[]; status: number } = await http.post(
    `/despesas/`,
    payload
  );
  return response;
}

export async function putExpense(
  id: string,
  payload: {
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
  }
) {
  const response: { data: ExpensesInterface; status: number } = await http.put(
    `/despesas/${id}/`,
    payload
  );
  return response;
}

// ==========================
// Compatibilidade com telas (back não tem filtros/busca custom)
// ==========================

export async function expensesFilteringItem(
  filtersOrPage:
    | { page?: number; q?: string; descricao?: string; fazenda?: string; conta?: string; nota_fiscal?: string }
    | number
) {
  const filters =
    typeof filtersOrPage === "number" ? { page: filtersOrPage } : filtersOrPage;
  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.q) params.append("q", filters.q);
  if (filters.descricao) params.append("descricao", filters.descricao);
  if (filters.fazenda) params.append("fazenda", filters.fazenda);
  if (filters.conta) params.append("conta", filters.conta);
  if (filters.nota_fiscal) params.append("nota_fiscal", filters.nota_fiscal);
  const response: { data: ExpensesInterface; status: number } = await http.get(
    `/despesas/?${params.toString()}`
  );
  return {
    ...response.data,
    results: (response.data.results || []).map((item) => {
      const raw = item as unknown as {
        fazenda?: string | { fazenda?: string };
        conta?: string | { descricao?: string };
      };
      return {
        ...item,
        fazenda:
          typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
        conta: typeof raw.conta === "string" ? raw.conta : raw.conta?.descricao ?? "",
      };
    }),
  };
}

export async function expenseItem(term: string) {
  return expensesFilteringItem({ page: 1, q: term });
}

export async function expensesItensFormat() {
  const response: { data: { label: string; value: string | number }[]; status: number } =
    await http.get("/despesas/itens/format/");
  return response.data;
}

// ==========================
// ⚠️ FUNÇÕES ANTIGAS (NÃO EXISTEM NO BACK)
// ==========================

// export async function expenseAccordingItem(...) { ... }
// export async function uploadPhotoItem(...) { ... }
// export async function expenseApproved(...) { ... }
// export async function expenseObservation(...) { ... }
