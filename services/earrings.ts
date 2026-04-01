import { http } from "./http";

export type EarringPayload = {
  brinco: number;
  proprietario?: string | null;
  fazenda?: string | null;
  lote?: string | null;
  sexo: string;
  raca?: string | null;
  data_entrada: string;
  kg_entrada?: number | null;
  valor_entrada: number;
};

function normalizeEarringRow(item: EarringInterface): EarringInterface {
  const raw = item as unknown as {
    proprietario?: string | { proprietario?: string };
    fazenda?: string | { fazenda?: string };
  };
  return {
    ...item,
    proprietario:
      typeof raw.proprietario === "string"
        ? raw.proprietario
        : raw.proprietario?.proprietario ?? "",
    fazenda:
      typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
  };
}

function normalizeEarringsPage(data: EarringsInterface): EarringsInterface {
  return {
    ...data,
    results: (data.results || []).map((row) => normalizeEarringRow(row)),
  };
}

export async function earrings(page: number) {
  const response: { data: EarringsInterface; status: number } = await http.get(
    `/brinco/?page=${page}`
  );
  return normalizeEarringsPage(response.data);
}

export async function earring(id: string) {
  const response: { data: EarringInterface; status: number } = await http.get(
    `/brinco/${id}/`
  );
  return normalizeEarringRow(response.data);
}

export async function deleteEarring(id: string) {
  const response: { data: EarringInterface; status: number } = await http.delete(
    `/brinco/${id}/`
  );
  return response;
}

export async function postEarring(payload: EarringPayload) {
  const response: { data: EarringInterface; status: number } = await http.post(
    `/brinco/`,
    payload
  );
  return response;
}

export async function putEarring(id: string, payload: EarringPayload) {
  const response: { data: EarringInterface; status: number } = await http.put(
    `/brinco/${id}/`,
    payload
  );
  return response;
}

type EarringsFilters = {
  page?: number;
  q?: string;
  brinco?: string;
  fazenda?: string;
  proprietario?: string;
  lote?: string;
};

export async function earringsFilteringItem(filtersOrPage: EarringsFilters | number) {
  const filters: EarringsFilters =
    typeof filtersOrPage === "number" ? { page: filtersOrPage } : filtersOrPage;

  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.q) params.append("q", filters.q);
  if (filters.brinco) params.append("brinco", filters.brinco);
  if (filters.fazenda) params.append("fazenda", filters.fazenda);
  if (filters.proprietario) params.append("proprietario", filters.proprietario);
  if (filters.lote) params.append("lote", filters.lote);

  const response: { data: EarringsInterface; status: number } = await http.get(
    `/brinco/?${params.toString()}`
  );
  return normalizeEarringsPage(response.data);
}

export async function earringItem(term: string) {
  return earringsFilteringItem({ page: 1, q: term });
}

export async function earringsItensFormat() {
  const response: { data: { label: string | number; value: string | number }[]; status: number } =
    await http.get("/brinco/itens/format/");
  return response.data;
}
