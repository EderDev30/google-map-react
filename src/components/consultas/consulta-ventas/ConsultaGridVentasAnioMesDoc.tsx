import { Articulo, Venta } from "../../../types/client.types";
import { CustomGridConsultaVenta } from "../../grid/CustomGridConsultaVenta";

type ConsultaGridVentasAnioMesDocProps = {
  data: Venta[];
};

export const ConsultaGridVentasAnioMesDoc = ({
  data,
}: ConsultaGridVentasAnioMesDocProps) => {
  const ofi = "01";
  const cia = "1";

  const columns = [
    { field: "Cia", headerName: "Cia", width: 50, valueGetter: () => cia },
    { field: "Oficina", headerName: "Ofi", width: 50, valueGetter: () => ofi },
    { field: "codCliente", headerName: "Codigo", width: 100 },
    { field: "anno", headerName: "Año", width: 70 },
    { field: "mes", headerName: "Mes", width: 70 },
    { field: "tipo_doc", headerName: "T. Doc", width: 70 },
    { field: "Mon", headerName: "Mon", width: 50 },
    { field: "total", headerName: "Ventas", width: 100 },
  ];

  const getRowId = (row: Venta | Articulo) => {
    let rowVenta = row as Venta;
    return `${rowVenta.codCliente}-${rowVenta.anno}-${rowVenta.mes}-${rowVenta.tipo_doc}`;
  };

  return (
    <CustomGridConsultaVenta
      data={data}
      columns={columns}
      title="Ventas x Año, Mes y Documento"
      getRowId={getRowId}
    />
  );
};
