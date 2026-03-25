import axios from 'axios';
import { getCookie, setCookie } from 'cookies-next';

const url = process.env.NEXT_PUBLIC_BACKEND_URL;
const urlProduct = process.env.NEXT_PUBLIC_BACKEND_URL_PRODUCT;

const configAuth = () => {
    const token = getCookie('access');
    return {headers: { 'Accept': 'application/json', 'Authorization': 'Bearer '+token}}
}

export async function farms(page: number) {
    try {
        const response: { data: FarmsInterface, status: number } = await axios.get(url+`/pedidos-sistema/api/v1/?page=${page}`, configAuth());
        return response.data;
    } catch(e: unknown) {
        const error = e as StatusResponse;
        setCookie('statusMe', error.response.status);
        window.location.reload();
    }
}

export async function farm(id: string) {
    const response: { data: FarmInterface, status: number } = await axios.get(url+`/pedidos-sistema/api/v1/${id}/`, configAuth());
    return response.data;
}

export async function farmItem(num_pedido: string) {
    const response: { data: FarmsInterface, status: number } = await axios.get(url+`/pedidos-sistema/api/v1/itens/${num_pedido}/`, configAuth());
    return response.data;
}

export async function farmsFilteringItem(
  page: number,
  uf: string,
  cidade: string,
  representante: string
) {
  const params = new URLSearchParams();

  params.append("page", page.toString());

  if (uf) params.append("uf", uf);
  if (cidade) params.append("cidade", cidade);
  if (representante) params.append("representante", representante);

  const response: { data: FarmsInterface, status: number } = await axios.get(
    `${url}/pedidos-sistema/api/v1/itens/filtros/faturamento/?${params.toString()}`,
    configAuth()
  );

  return response.data;
}

export async function farmAccordingItem(status_analise: string) {
    const response: { data: FarmsInterface, status: number } = await axios.get(url+`/pedidos-sistema/api/v1/itens/filtro/conforme/?status_analise=${status_analise}`, configAuth());
    return response.data;
}

export async function uploadPhotoItem(num_pedido: string, formData: FormData) {
    const response: { data: FarmInterface, status: number } = await axios.post(url+`/pedidos-sistema/api/v1/itens/${num_pedido}/`, formData, configAuth());
    return response;
}

export async function farmApproved(num_pedido: string, id_analise: number, aprovado: boolean) {
    const response: { data: FarmInterface, status: number } = await axios.patch(url+`/pedidos-sistema/api/v1/itens/${num_pedido}/`, {id_analise, aprovado}, configAuth());
    return response;
}

export async function farmObservation(num_pedido: string, observacao: string) {
    const response: { data: FarmInterface, status: number } = await axios.post(url+`/pedidos-sistema/api/v1/itens/observacao/${num_pedido}/`, {observacao}, configAuth());
    return response;
}

export async function deletefarm(id: string) {
    const response: { data: FarmInterface, status: number } = await axios.delete(url+`/pedidos-sistema/api/v1/${id}/`, configAuth());
    return response;
}

export async function postfarm(formData: FormData) {
    const response: { data: FarmInterface[], status: number } = await axios.post(url+`/pedidos-sistema/api/v1/`, formData, configAuth());
    return response;
}

export async function putfarm(id: string, num_pedido: string, cliente: string, fantasia: string, empresa: string, cpf_cnpj: string, telefone: string, email: string, cep: string, endereco: string, bairro: string, city: string, uf: string, inscricao_estadual: string, representante: string, status: string, conforme: boolean, carga: string, data_emissao: string, data_validade: string, previsao_embarque: string, ultima_entrega: string, tipo_venda: string, forma_pagamento: string, endereco_entrega: string, prazo_entrega: string) {
    const response: { data: FarmsInterface, status: number } = await axios.put(url+`/pedidos-sistema/api/v1/${id}/`, {num_pedido, cliente, fantasia, empresa, cpf_cnpj, telefone, email, cep, endereco, bairro, city, uf, inscricao_estadual, representante, status, conforme, carga, data_emissao, data_validade, previsao_embarque, ultima_entrega, tipo_venda, forma_pagamento, endereco_entrega, prazo_entrega}, configAuth());
    return response;
}

export async function detailsProduct(codigo: string) {
    const response: { data: {volume: number, peso: number}, status: number } = await axios.get(urlProduct+`/produtos/api/v1/custo/produto/producao/codigo/${codigo}/`);
    return response;
}