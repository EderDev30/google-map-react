import { GridColDef } from "@mui/x-data-grid";
import { Devolucion } from "../../../types/client.types";
import { CustomGridConsultaDevolucion } from "../../grid/CustomGridConsultaDevolucion";

type ConsultaGridDevolucionesProps = {
  data: Devolucion[];
};

export const ConsultaGridDevoluciones = ({
  data,
}: ConsultaGridDevolucionesProps) => {
  const ofi = "01";
  const cia = "1";

  const columns: GridColDef[] = [
    { field: "Cia", headerName: "Cia", width: 50, valueGetter: () => cia },
    { field: "Oficina", headerName: "Ofi", width: 50, valueGetter: () => ofi },
    { field: "codCliente", headerName: "Codigo", width: 100 },
    { field: "motivo", headerName: "Motivo", width: 300 },
    { field: "Mon", headerName: "Mon", width: 50 },
    { field: "Total", headerName: "Rechazos", width: 100 },
  ];

  const getRowId = (row: Devolucion) => {
    return `${row.codCliente}-${row.motivo}`;
  };

  return (
    <CustomGridConsultaDevolucion
      data={data}
      columns={columns}
      title=""
      getRowId={getRowId}
    />
  );
};
