import { axiosWrapper } from "../axios-wrapper";
import {
  CarrierResult,
  DespachoResult,
  UpdateDespachoProp,
  UpdateDespachoResult,
} from "../types/dispatch.types";

export function getCarriers() {
  return axiosWrapper
    .post<CarrierResult>("/api/getDespachos")
    .then((response) => response.data.data);
}

export function getDespachos(vehiculoId: string, color: string) {
  return axiosWrapper
    .post<DespachoResult>("/api/getDespachoTransportista/", {
      vehiculo: vehiculoId,
    })
    .then((response) => {
      let despachos = response.data.data;
      for (let despacho of despachos) {
        despacho.color = color;
      }
      return despachos;
    });
}

export function updateDespacho(updateDespachoProp: UpdateDespachoProp) {
  return axiosWrapper
    .put<UpdateDespachoResult>("/api/updateDespacho/", updateDespachoProp)
    .then((response) => response.data.message);
}
