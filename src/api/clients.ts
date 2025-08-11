import { axiosWrapper } from "../axios-wrapper";
import {
  ClientDevolucionesResult,
  ClientMotivosDevolucionesResult,
  ClientResult,
  ClientVentasResult,
  ClientesVentasAgrupadasResult,
  CuentasCorrientesAgrupadasResult,
  DevolucionesAgrupadasResult,
  UpdateClientProps,
  UpdateClientXYResult,
} from "../types/client.types";

const getLocalStorageCia = () => {
  return localStorage.getItem("idCia");
};

const getLocalStorageOfi = () => {
  return localStorage.getItem("idOfi");
};

export function getClients() {
  return axiosWrapper
    .get<ClientResult>("/api/getClientes/1/01")
    .then((response) => response.data.data);
}

export function getClientVentas(clientId: string) {
  return axiosWrapper
    .get<ClientVentasResult>(`/api/getClientesVentasAnioMes/01/1/${clientId}`)
    .then((response) => response.data.data);
}

export function getClientDevoluciones(clientId: string) {
  return axiosWrapper
    .get<ClientDevolucionesResult>(
      `/api/getClientesDevolucionesAnioMes/01/1/${clientId}`
    )
    .then((response) => response.data.data);
}

export function getClientMotivosDevoluciones(clientId: string) {
  return axiosWrapper
    .get<ClientMotivosDevolucionesResult>(
      `/api/getClientesDevoluciones/01/1/${clientId}`
    )
    .then((response) => response.data.data);
}

export function getClientesVentasAgrupadas(clientsIds: string[]) {
  return axiosWrapper
    .post<ClientesVentasAgrupadasResult>(`/api/getClientesVentasAgrupadas/`, {
      cia: getLocalStorageCia(),
      ofi: getLocalStorageOfi(),
      clientes: clientsIds,
    })
    .then((response) => response.data.data);
}

export function getDevolucionesAgrupadas(clientsIds: string[]) {
  return axiosWrapper
    .post<DevolucionesAgrupadasResult>(`/api/getDevolucionesAgrupadas/`, {
      cia: getLocalStorageCia(),
      ofi: getLocalStorageOfi(),
      clientes: clientsIds,
    })
    .then((response) => response.data.data);
}

export function getCuentasCorrientesAgrupadas(clientsIds: string[]) {
  return axiosWrapper
    .post<CuentasCorrientesAgrupadasResult>(
      `/api/getCuentasCorrientesAgrupadas/`,
      {
        cia: getLocalStorageCia(),
        ofi: getLocalStorageOfi(),
        clientes: clientsIds,
      }
    )
    .then((response) => response.data.data);
}

export function updateClientXY(updateClientProp: UpdateClientProps) {
  return axiosWrapper
    .post<UpdateClientXYResult>("/api/updateXY/", updateClientProp)
    .then((response) => response.data.message);
}
