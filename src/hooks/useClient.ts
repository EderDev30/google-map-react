import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getClientDevoluciones,
  getClientesVentasAgrupadas,
  getClientMotivosDevoluciones,
  getClients,
  getClientVentas,
  getCuentasCorrientesAgrupadas,
  getDevolucionesAgrupadas,
  updateClientXY,
} from "../api/clients";
import { UpdateClientProps } from "../types/client.types";

export const useGetClients = () => {
  return useQuery(["Clients"], getClients, { staleTime: 1000 * 60 * 5 });
};

export const useGetClientVentas = (clientId: string) => {
  return useQuery({
    queryKey: ["Ventas", clientId],
    queryFn: () => getClientVentas(clientId),
  });
};

export const useGetClientDevoluciones = (clientId: string) => {
  return useQuery({
    queryKey: ["Devoluciones", clientId],
    queryFn: () => getClientDevoluciones(clientId),
  });
};

export const useGetClientMotivosDevoluciones = (clientId: string) => {
  return useQuery({
    queryKey: ["MotivosDevoluciones", clientId],
    queryFn: () => getClientMotivosDevoluciones(clientId),
  });
};

export const useGetClientesVentasAgrupadas = (clientsIds: string[]) => {
  return useQuery({
    queryKey: ["ClientesVentasAgrupadas", clientsIds],
    queryFn: () => getClientesVentasAgrupadas(clientsIds),
  });
};

export const useGetDevolucionesAgrupadas = (clientsIds: string[]) => {
  return useQuery({
    queryKey: ["DevolucionesAgrupadas", clientsIds],
    queryFn: () => getDevolucionesAgrupadas(clientsIds),
  });
};

export const useGetCuentasCorrientesAgrupadas = (clientsIds: string[]) => {
  return useQuery({
    queryKey: ["CuentasCorrientesAgrupadas", clientsIds],
    queryFn: () => getCuentasCorrientesAgrupadas(clientsIds),
  });
};

export const useUpdateClientXY = () => {
  return useMutation({
    mutationFn: (updateClientProp: UpdateClientProps) =>
      updateClientXY(updateClientProp),
  });
};
