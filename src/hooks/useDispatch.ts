import { useMutation, useQuery } from "@tanstack/react-query";
import { getCarriers, getDespachos, updateDespacho } from "../api/dispatch";
import { UpdateDespachoProp } from "../types/dispatch.types";

export const useGetCarriers = () => {
  return useQuery(["Carriers"], getCarriers);
};

export const useGetDespachos = (vehiculoId: string, color: string) => {
  return useQuery({
    queryKey: ["Despachos", vehiculoId, color],
    queryFn: () => getDespachos(vehiculoId, color),
    enabled: vehiculoId !== "0",
  });
};

export const useUpdateDespacho = () => {
  return useMutation({
    mutationFn: (updateDespachoProp: UpdateDespachoProp) =>
      updateDespacho(updateDespachoProp),
  });
};
