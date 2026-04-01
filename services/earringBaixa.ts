import { http } from "./http";

const BAIXA_BASE = "/brinco/baixa/brinco";

export type EarringWriteoffPayload = {
  brinco: string;
  data: string;
  fazenda?: string | null;
  lote?: string | null;
  motivo_baixa?: string | null;
  descricao?: string | null;
  kg_saida?: number | null;
  valor_saida?: number | null;
};

function normalizeWriteoffRow(item: EarringWriteoffInterface): EarringWriteoffInterface {
  const raw = item as unknown as {
    brinco?: number | { brinco?: number };
    fazenda?: string | { fazenda?: string };
  };
  const brincoNum =
    typeof raw.brinco === "number"
      ? raw.brinco
      : raw.brinco && typeof raw.brinco === "object"
        ? raw.brinco.brinco ?? 0
        : 0;
  return {
    ...item,
    brinco: brincoNum,
    fazenda:
      typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
  };
}

function normalizeWriteoffsPage(data: EarringWriteoffsInterface): EarringWriteoffsInterface {
  return {
    ...data,
    results: (data.results || []).map((row) => normalizeWriteoffRow(row)),
  };
}

export async function earringWriteoffs(page: number) {
  const response: { data: EarringWriteoffsInterface; status: number } = await http.get(
    `${BAIXA_BASE}/?page=${page}`
  );
  return normalizeWriteoffsPage(response.data);
}

export async function earringWriteoff(id: string) {
  const response: { data: EarringWriteoffInterface; status: number } = await http.get(
    `${BAIXA_BASE}/${id}/`
  );
  return normalizeWriteoffRow(response.data);
}

export async function deleteEarringWriteoff(id: string) {
  return http.delete(`${BAIXA_BASE}/${id}/`);
}

export async function postEarringWriteoff(payload: EarringWriteoffPayload) {
  return http.post(`${BAIXA_BASE}/`, payload);
}

export async function putEarringWriteoff(id: string, payload: EarringWriteoffPayload) {
  return http.put(`${BAIXA_BASE}/${id}/`, payload);
}

type EarringWriteoffFilters = {
  page?: number;
  q?: string;
  fazenda?: string;
  brinco?: string;
};

export async function earringWriteoffsFilteringItem(
  filtersOrPage: EarringWriteoffFilters | number
) {
  const filters: EarringWriteoffFilters =
    typeof filtersOrPage === "number" ? { page: filtersOrPage } : filtersOrPage;

  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.q) params.append("q", filters.q);
  if (filters.fazenda) params.append("fazenda", filters.fazenda);
  if (filters.brinco) params.append("brinco", filters.brinco);

  const response: { data: EarringWriteoffsInterface; status: number } = await http.get(
    `${BAIXA_BASE}/?${params.toString()}`
  );
  return normalizeWriteoffsPage(response.data);
}

export async function earringWriteoffItem(term: string) {
  return earringWriteoffsFilteringItem({ page: 1, q: term });
}

export async function earringWriteoffsItensFormat() {
  const response: { data: { label: string | number; value: string | number }[]; status: number } =
    await http.get("/brinco/baixa/itens/format/");
  return response.data;
}
