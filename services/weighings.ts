import { http } from "./http";

// ==========================
// ✅ FUNÇÕES ATIVAS (CORRETAS)
// ==========================

export async function weighings(page: number) {
  const response: { data: WeighingsInterface; status: number } = await http.get(
    `/pesagens/?page=${page}`
  );
  return response.data;
}

export async function weighing(id: string) {
  const response: { data: WeighingInterface; status: number } = await http.get(
    `/pesagens/${id}/`
  );
  return response.data;
}

export async function deleteWeighing(id: string) {
  const response: { data: WeighingInterface; status: number } =
    await http.delete(`/pesagens/${id}/`);
  return response;
}

export async function postWeighing(payload: {
  data_pesagem: string;
  brinco: string;
  total_kg: number;
}) {
  const response: { data: WeighingInterface[]; status: number } =
    await http.post(`/pesagens/`, payload);
  return response;
}

export async function putWeighing(
  id: string,
  payload: { data_pesagem: string; brinco: string; total_kg: number }
) {
  const response: { data: WeighingsInterface; status: number } = await http.put(
    `/pesagens/${id}/`,
    payload
  );
  return response;
}

// ==========================
// Compatibilidade com telas (back não tem filtros/busca custom)
// ==========================

export async function weighingsFilteringItem(
  filtersOrPage: { page?: number; q?: string; brinco?: string; data_pesagem?: string } | number
) {
  const filters =
    typeof filtersOrPage === "number" ? { page: filtersOrPage } : filtersOrPage;
  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.q) params.append("q", filters.q);
  if (filters.brinco) params.append("brinco", filters.brinco);
  if (filters.data_pesagem) params.append("data_pesagem", filters.data_pesagem);

  const response: { data: WeighingsInterface; status: number } = await http.get(
    `/pesagens/?${params.toString()}`
  );
  return response.data;
}

export async function weighingItem(term: string) {
  return weighingsFilteringItem({ page: 1, q: term });
}

// Não há endpoint /itens/format em pesagens no back atual.
export async function weighingsItensFormat() {
  return [] as { label: string; value: string | number }[];
}

// ==========================
// ⚠️ FUNÇÕES ANTIGAS (NÃO EXISTEM NO BACK)
// ==========================

// export async function weighingAccordingItem(...) { ... }
// export async function uploadPhotoItem(...) { ... }
// export async function weighingApproved(...) { ... }
// export async function weighingObservation(...) { ... }
