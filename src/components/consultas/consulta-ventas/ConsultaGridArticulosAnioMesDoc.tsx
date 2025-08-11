import { Articulo, Venta } from "../../../types/client.types";
import { CustomGridConsultaVenta } from "../../grid/CustomGridConsultaVenta";

type ConsultaGridArticulosAnioMesDocProps = {
  data: Articulo[];
};

export const ConsultaGridArticulosAnioMesDoc = ({
  data,
}: ConsultaGridArticulosAnioMesDocProps) => {
  const ofi = "01";
  const cia = "1";

  const columns = [
    { field: "Cia", headerName: "Cia", width: 50, valueGetter: () => cia },
    { field: "Oficina", headerName: "Ofi", width: 50, valueGetter: () => ofi },
    { field: "anno", headerName: "Año", width: 70 },
    { field: "mes", headerName: "Mes", width: 70 },
    { field: "tipo_doc", headerName: "T. Doc", width: 70 },
    { field: "Tipo", headerName: "Tipo", width: 70 },
    { field: "cod_art", headerName: "Cod Art", width: 150 },
    { field: "descripcion", headerName: "Descripcion", width: 300 },
    { field: "mon", headerName: "Mon", width: 50 },
    { field: "Total", headerName: "Ventas", width: 100 },
  ];

  const getRowId = (row: Venta | Articulo) => {
    let rowArticulo = row as Articulo;
    return `${rowArticulo.codCliente}-${rowArticulo.anno}-${rowArticulo.mes}-${rowArticulo.cod_art}-${rowArticulo.tipo_doc}`;
  };

  return (
    <CustomGridConsultaVenta
      data={data}
      columns={columns}
      title="Articulos x Año, Mes y Documento"
      getRowId={getRowId}
    />
  );
};
