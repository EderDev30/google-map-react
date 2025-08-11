import { GridColDef } from "@mui/x-data-grid";
import { CustomGridConsultaVenta } from "../../grid/CustomGridConsultaVenta";
import { Articulo, Venta } from "../../../types/client.types";

type ConsultaGridVentasProps = {
  data: Venta[];
};

export const ConsultaGridVentas = ({ data }: ConsultaGridVentasProps) => {
  const ofi = "01";
  const cia = "1";

  const columns: GridColDef[] = [
    { field: "Cia", headerName: "Cia", width: 50, valueGetter: () => cia },
    { field: "Oficina", headerName: "Ofi", width: 50, valueGetter: () => ofi },
    { field: "codCliente", headerName: "Codigo", width: 100 },
    { field: "anno", headerName: "Año", width: 70 },
    { field: "Mon", headerName: "Mon", width: 50 },
    { field: "total", headerName: "Ventas", width: 100 },
  ];

  const getRowId = (row: Venta | Articulo) => {
    let rowVenta = row as Venta;
    return `${rowVenta.codCliente}-${rowVenta.anno}`;
  };

  return (
    <CustomGridConsultaVenta
      data={data}
      columns={columns}
      title="Ventas"
      getRowId={getRowId}
    />
  );
};
