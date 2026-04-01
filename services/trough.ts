import { http } from "./http";

type TroughFilters = {
  page?: number;
  cocho?: string;
};

function normalizeTroughs(data: TroughsInterface): TroughsInterface {
  return {
    ...data,
    results: (data.results || []).map((item) => ({
      ...item,
      fazenda:
        typeof item.fazenda === "string"
          ? item.fazenda
          : (item as unknown as { fazenda?: { fazenda?: string } }).fazenda?.fazenda ?? "",
    })),
  };
}

export async function troughs(page: number) {
  const response: { data: TroughsInterface; status: number } = await http.get(
    `/cocho/?page=${page}`
  );
  return normalizeTroughs(response.data);
}

export async function trough(id: string) {
  const response: { data: TroughInterface; status: number } = await http.get(
    `/cocho/${id}/`
  );
  const raw = response.data as unknown as { fazenda?: string | { fazenda?: string } };
  return {
    ...response.data,
    fazenda:
      typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
  };
}

export async function postTrough(payload: { fazenda: string; cocho: string }) {
  const response: { data: TroughInterface; status: number } = await http.post(
    `/cocho/`,
    payload
  );
  return response;
}

export async function putTrough(id: string, payload: { fazenda: string; cocho: string }) {
  const response: { data: TroughInterface; status: number } = await http.put(
    `/cocho/${id}/`,
    payload
  );
  return response;
}

export async function deleteTrough(id: string) {
  const response: { data: TroughInterface; status: number } = await http.delete(
    `/cocho/${id}/`
  );
  return response;
}

export async function troughsFilteringItem(filters: TroughFilters) {
  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.cocho) params.append("cocho", filters.cocho);

  const response: { data: TroughsInterface; status: number } = await http.get(
    `/cocho/?${params.toString()}`
  );
  return normalizeTroughs(response.data);
}

export async function troughItem(term: string) {
  return troughsFilteringItem({ page: 1, cocho: term });
}

export async function troughsItensFormat() {
  const response: { data: { label: string; value: string | number }[]; status: number } =
    await http.get("/cocho/itens/format/");
  return response.data;
}
