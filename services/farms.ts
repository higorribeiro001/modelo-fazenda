import axios from "axios";
import { http } from "./http";

const urlProduct = process.env.NEXT_PUBLIC_BACKEND_URL_PRODUCT;

export async function farms(page: number) {
  const response: { data: FarmsInterface; status: number } = await http.get(
    `/fazenda/?page=${page}`
  );
  return response.data;
}

export async function farm(id: string) {
  const response: { data: FarmInterface; status: number } = await http.get(
    `/fazenda/${id}/`
  );
  return response.data;
}

export async function deletefarm(id: string) {
  const response: { data: FarmInterface; status: number } = await http.delete(
    `/fazenda/${id}/`
  );
  return response;
}

export async function postfarm(payload: { fazenda: string; area_ha: number }) {
  const response: { data: FarmInterface; status: number } = await http.post(
    `/fazenda/`,
    payload
  );
  return response;
}

export async function putfarm(
  id: string,
  payload: { fazenda: string; area_ha: number }
) {
  const response: { data: FarmInterface; status: number } = await http.put(
    `/fazenda/${id}/`,
    payload
  );
  return response;
}

type FarmsFilters = {
  page?: number;
  fazenda?: string;
  area_min?: number;
  area_max?: number;
};

export async function farmsFilteringItem(
  filtersOrPage: FarmsFilters | number
) {
  const filters: FarmsFilters =
    typeof filtersOrPage === "number" ? { page: filtersOrPage } : filtersOrPage;

  const params = new URLSearchParams();

  if (filters.page) params.append("page", String(filters.page));
  if (filters.fazenda) params.append("fazenda", filters.fazenda);
  if (filters.area_min !== undefined) {
    params.append("area_min", String(filters.area_min));
  }
  if (filters.area_max !== undefined) {
    params.append("area_max", String(filters.area_max));
  }

  const response: { data: FarmsInterface; status: number } = await http.get(
    `/fazenda/?${params.toString()}`
  );

  return response.data;
}

export async function farmItem(term: string) {
  return farmsFilteringItem({ page: 1, fazenda: term });
}

export async function farmsItensFormat() {
  const response: {
    data: { label: string; value: string | number }[];
    status: number;
  } = await http.get("/fazenda/itens/format/");
  return response.data;
}

export async function detailsProduct(codigo: string) {
  const response: {
    data: { volume: number; peso: number };
    status: number;
  } = await axios.get(
    urlProduct +
      `/produtos/api/v1/custo/produto/producao/codigo/${codigo}/`
  );
  return response;
}