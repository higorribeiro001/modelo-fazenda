import { http } from "./http";

// ==========================
// ✅ FUNÇÕES ATIVAS (CORRETAS)
// ==========================

export async function revenues(page: number) {
  const response: { data: RevenuesInterface; status: number } = await http.get(
    `/receitas/?page=${page}`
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

export async function revenue(id: string) {
  const response: { data: RevenueInterface; status: number } = await http.get(
    `/receitas/${id}/`
  );
  return response.data;
}

export async function deleteRevenue(id: string) {
  const response: { data: RevenueInterface; status: number } = await http.delete(
    `/receitas/${id}/`
  );
  return response;
}

export async function postRevenue(payload: {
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
}) {
  const response: { data: RevenueInterface[]; status: number } = await http.post(
    `/receitas/`,
    payload
  );
  return response;
}

export async function putRevenue(
  id: string,
  payload: {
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
  }
) {
  const response: { data: RevenuesInterface; status: number } = await http.put(
    `/receitas/${id}/`,
    payload
  );
  return response;
}

// ==========================
// Compatibilidade com telas (back não tem filtros/busca custom)
// ==========================

export async function revenuesFilteringItem(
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
  const response: { data: RevenuesInterface; status: number } = await http.get(
    `/receitas/?${params.toString()}`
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

export async function revenueItem(term: string) {
  return revenuesFilteringItem({ page: 1, q: term });
}

export async function revenuesItensFormat() {
  const response: { data: { label: string; value: string | number }[]; status: number } =
    await http.get("/receitas/itens/format/");
  return response.data;
}

// ==========================
// ⚠️ FUNÇÕES ANTIGAS (NÃO EXISTEM NO BACK)
// ==========================

// export async function revenueAccordingItem(...) { ... }
// export async function uploadPhotoItem(...) { ... }
// export async function revenueApproved(...) { ... }
// export async function revenueObservation(...) { ... }
