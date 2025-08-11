export type CarrierResult = {
  data: Carrier[];
  message: string;
};

export type Carrier = {
  Chofer: string;
  Clientes: number;
  ClteSinXY: number;
  Guia: string;
  Movi: string;
  Pedidos: number;
  Peso: number;
  Placa: string;
  PorcentajeOcupado: number;
  Rgb: string;
  cia: string;
  color: string;
  color_hex: string;
  cvehiculo_id: string;
  icono: string;
  libre: number;
  numero: number;
  oficina: string;
  tara: number;
};

export type DespachoResult = {
  data: Despacho[];
  message: string;
};

export type Despacho = {
  CodCorporativo: string;
  DNI: string;
  DescGiro: string;
  Negocio: string;
  NombreVendedor: string;
  Ruc: string;
  Telefono: string;
  Visita: string;
  cid_direnvio: string;
  desc_linea: string;
  mdirec_env: string;
  rutaCodigo: string;
  rutaDespacho: string;
  x: number;
  y: number;
  color?: string;
};

export type FilteredDespachosObject = {
  [key: string]: Despacho[];
};

export type UpdateDespachoProp = {
  cia: string;
  ofi: string;
  transportista: string;
  vehiculo: string;
  direnvio: string[];
};

export type UpdateDespachoResult = {
  message: string;
};
