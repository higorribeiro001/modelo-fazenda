import { http } from "./http";

export async function owners(page: number) {
  const response: { data: OwnersInterface; status: number } = await http.get(
    `/proprietario/?page=${page}`
  );
  return response.data;
}

export async function owner(id: string) {
  const response: { data: OwnerInterface; status: number } = await http.get(
    `/proprietario/${id}/`
  );
  return response.data;
}

export async function deleteOwner(id: string) {
  const response: { data: OwnerInterface; status: number } = await http.delete(
    `/proprietario/${id}/`
  );
  return response;
}

export async function postOwner(payload: { proprietario: string }) {
  const response: { data: OwnerInterface; status: number } = await http.post(
    `/proprietario/`,
    payload
  );
  return response;
}

export async function putOwner(
  id: string,
  payload: { proprietario: string }
) {
  const response: { data: OwnerInterface; status: number } = await http.put(
    `/proprietario/${id}/`,
    payload
  );
  return response;
}

type OwnersFilters = {
  page?: number;
  proprietario?: string;
};

export async function ownersFilteringItem(
  filtersOrPage: OwnersFilters | number
) {
  const filters: OwnersFilters =
    typeof filtersOrPage === "number"
      ? { page: filtersOrPage }
      : filtersOrPage;

  const params = new URLSearchParams();

  if (filters.page) params.append("page", String(filters.page));
  if (filters.proprietario) {
    params.append("proprietario", filters.proprietario);
  }

  const response: { data: OwnersInterface; status: number } = await http.get(
    `/proprietario/?${params.toString()}`
  );

  return response.data;
}

export async function ownerItem(term: string) {
  return ownersFilteringItem({ page: 1, proprietario: term });
}

export async function ownersItensFormat() {
  const response: {
    data: { label: string; value: string | number }[];
    status: number;
  } = await http.get("/proprietario/itens/format/");
  return response.data;
}

