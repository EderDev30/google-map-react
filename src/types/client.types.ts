export type ClientResult = {
  message: string;
  data: Client[];
};

export type Client = {
  codRow: string;
  cid_clie: string;
  cnomb_clie: string;
  mdirec_env: string;
  distrito_env: string;
  provincia_env: string;
  cid_vend: string;
  nombre_vendedor: string;
  desc_linea: string;
  cvisita: string;
  corden_visita: string;
  cdesc_ruta: string;
  cdesc_grupclie: string;
  descripcion_giro: string;
  cnegocio: string;
  cid_categoria: string;
  cforma_pago: string;
  tope_credito_soles: number;
  tope_credito_dolares: number;
  Lunes: string;
  Martes: string;
  Miercoles: string;
  Jueves: string;
  Viernes: string;
  Sabado: string;
  Domingo: string;
  ccodigo_ruta_despacho: string;
  clie_ref1: string;
  clie_ref2: string;
  clie_ref3: string;
  clie_ref4: string;
  clie_ref5: string;
  ctelef1_clie: string;
  nombre_contacto: string;
  cdocumento_dni: string;
  cruc_clie: string;
  cid_cliente_corp: string;
  x: number;
  y: number;
  cid_direnvio: string;
  cid_linea: string;
  dfecha_empadronamiento: string;
  Cruta_codigo: string;
  dfecha_inicio_relet?: string;
  lcliente_corporativo: boolean;
  lasocia_corporativo: boolean;
  ctipo_negocio: string;
  mdirec_clie: string;
  cubigeo_clie: string;
  ctelef2_clie: string;
  cfax_clie: string;
  cid_grupclie: string;
  cdias_semana_id_visita: string;
  cdescripcion: string;
  cid_stat_clie: string;
  cforma_pago_id: string;
  cid_limite: string;
  cubigeo_env: string;
  nid_cia: string;
  cid_ofi: string;
};

export type ClientVentasResult = {
  message: string;
  data: Venta[];
};

export type Venta = {
  anno: number;
  mes?: number;
  codCliente?: string;
  tipo_doc?: string;
  Mon: string;
  total: number;
};

export type Articulo = {
  Tipo: string;
  Total: number;
  anno: number;
  codCliente: string;
  cod_art: string;
  descripcion: string;
  mes?: number;
  mon: string;
  tipo_doc?: string;
};

export type ClientDevolucionesResult = {
  data: Devolucion[];
  message: string;
};

export type Devolucion = {
  Mon: string;
  Tipo_Doc?: string;
  Total: number;
  anno?: number;
  codCliente: string;
  mes?: number;
  motivo: string;
};

export type ClientMotivosDevolucionesResult = {
  data: MotivoDevolucion[];
  message: string;
};

export type MotivoDevolucion = {
  Mon: string;
  Total: number;
  motivo: string;
};

export type ClientesVentasAgrupadasResult = {
  data: ClientesVentasAgrupadas;
  message: string;
};

export type ClientesVentasAgrupadas = {
  articulo: Articulo[];
  articuloAnioMes: Articulo[];
  articuloAnioMesDocu: Articulo[];
  ventaAnio: Venta[];
  ventaAnioMes: Venta[];
  ventaAnioMesDocu: Venta[];
};

export type DevolucionesAgrupadasResult = {
  data: DevolucionesAgrupadas;
  message: string;
};

export type DevolucionesAgrupadas = {
  devoluciones: Devolucion[];
  devolucionesAnio: Devolucion[];
  devolucionesAnioMes: Devolucion[];
  devolucionesAnioMesDocumento: Devolucion[];
};

export type CuentaCorriente = {
  Mon: string;
  Tipo_Doc?: string;
  anno?: number;
  codCliente: string;
  mes?: number;
  nmonto: number;
  npagos: number;
  nsaldo: number;
};

export type CuentasCorrientesAgrupadasResult = {
  data: CuentasCorrientesAgrupadas;
  message: string;
};

export type CuentasCorrientesAgrupadas = {
  cuentasCorrientes: CuentaCorriente[];
  cuentasCorrientesAnio: CuentaCorriente[];
  cuentasCorrientesAnioMes: CuentaCorriente[];
  cuentasCorrientesAnioMesDocumento: CuentaCorriente[];
};

export type UpdateClientXYResult = {
  message: string;
};

export type UpdateClientProps = {
  cliente: string;
  x: number;
  y: number;
  direnvio: string;
};
