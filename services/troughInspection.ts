import { http } from "./http";

type TroughInspectionFilters = {
  page?: number;
  q?: string;
  classificacao?: string;
  fazenda?: string;
  cocho?: string;
};

function normalizeInspections(
  data: TroughsInspectionInterface
): TroughsInspectionInterface {
  return {
    ...data,
    results: (data.results || []).map((item) => {
      const raw = item as unknown as {
        fazenda?: string | { fazenda?: string };
        cocho?: string | { cocho?: string };
      };
      return {
        ...item,
        fazenda:
          typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
        cocho: typeof raw.cocho === "string" ? raw.cocho : raw.cocho?.cocho ?? "",
      };
    }),
  };
}

export async function troughInspections(page: number) {
  const response: { data: TroughsInspectionInterface; status: number } = await http.get(
    `/cocho/inspecao-cocho/?page=${page}`
  );
  return normalizeInspections(response.data);
}

export async function troughInspection(id: string) {
  const response: { data: TroughInspectionInterface; status: number } = await http.get(
    `/cocho/inspecao-cocho/${id}/`
  );
  const raw = response.data as unknown as {
    fazenda?: string | { fazenda?: string };
    cocho?: string | { cocho?: string };
  };
  return {
    ...response.data,
    fazenda:
      typeof raw.fazenda === "string" ? raw.fazenda : raw.fazenda?.fazenda ?? "",
    cocho: typeof raw.cocho === "string" ? raw.cocho : raw.cocho?.cocho ?? "",
  };
}

export async function troughInspectionsFilteringItem(
  filters: TroughInspectionFilters
) {
  const params = new URLSearchParams();
  if (filters.page) params.append("page", String(filters.page));
  if (filters.q) params.append("q", filters.q);
  if (filters.classificacao) params.append("classificacao", filters.classificacao);
  if (filters.fazenda) params.append("fazenda", filters.fazenda);
  if (filters.cocho) params.append("cocho", filters.cocho);

  const response: { data: TroughsInspectionInterface; status: number } = await http.get(
    `/cocho/inspecao-cocho/?${params.toString()}`
  );
  return normalizeInspections(response.data);
}

export async function troughInspectionItem(term: string) {
  return troughInspectionsFilteringItem({ page: 1, q: term });
}
