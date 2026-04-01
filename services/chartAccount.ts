import { http } from "./http";

type ChartAccountFilters = {
  page?: number;
  descricao?: string;
  grupo?: string;
  tipo?: string;
};

export async function chartAccounts(page: number) {
  const response: { data: ChartAccountsInterface; status: number } = await http.get(
    `/plano-contas/?page=${page}`
  );
  return response.data;
}

export async function chartAccount(id: string) {
  const response: { data: ChartAccountInterface; status: number } = await http.get(
    `/plano-contas/${id}/`
  );
  return response.data;
}

export async function postChartAccount(payload: {
  tipo: string;
  grupo: string;
  descricao: string;
}) {
  const response: { data: ChartAccountInterface; status: number } = await http.post(
    `/plano-contas/`,
    payload
  );
  return response;
}

export async function putChartAccount(
  id: string,
  payload: { tipo: string; grupo: string; descricao: string }
) {
  const response: { data: ChartAccountInterface; status: number } = await http.put(
    `/plano-contas/${id}/`,
    payload
  );
  return response;
}

export async function deleteChartAccount(id: string) {
  const response: { data: ChartAccountInterface; status: number } = await http.delete(
    `/plano-contas/${id}/`
  );
  return response;
}

export async function chartAccountsFilteringItem(filters: ChartAccountFilters) {
  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.descricao) params.append("descricao", filters.descricao);
  if (filters.grupo) params.append("grupo", filters.grupo);
  if (filters.tipo) params.append("tipo", filters.tipo);

  const response: { data: ChartAccountsInterface; status: number } = await http.get(
    `/plano-contas/?${params.toString()}`
  );
  return response.data;
}

export async function chartAccountItem(term: string) {
  return chartAccountsFilteringItem({ page: 1, descricao: term });
}

export async function chartAccountsItensFormat(grupo?: string) {
  const response: { data: { label: string; value: string | number }[]; status: number } =
    await http.post("/plano-contas/itens/format/", grupo ? { grupo } : {});
  return response.data;
}
