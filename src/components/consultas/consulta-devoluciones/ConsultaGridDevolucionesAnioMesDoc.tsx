import { GridColDef } from "@mui/x-data-grid";
import { Devolucion } from "../../../types/client.types";
import { CustomGridConsultaDevolucion } from "../../grid/CustomGridConsultaDevolucion";

type ConsultaGridDevolucionesAnioMesDocProps = {
  data: Devolucion[];
};

export const ConsultaGridDevolucionesAnioMesDoc = ({
  data,
}: ConsultaGridDevolucionesAnioMesDocProps) => {
  const ofi = "01";
  const cia = "1";

  const columns: GridColDef[] = [
    { field: "Cia", headerName: "Cia", width: 50, valueGetter: () => cia },
    { field: "Oficina", headerName: "Ofi", width: 50, valueGetter: () => ofi },
    { field: "codCliente", headerName: "Codigo", width: 100 },
    { field: "anno", headerName: "Año", width: 70 },
    { field: "mes", headerName: "Mes", width: 70 },
    { field: "Tipo_Doc", headerName: "T. Doc", width: 70 },
    { field: "motivo", headerName: "Motivo", width: 300 },
    { field: "Mon", headerName: "Mon", width: 50 },
    { field: "Total", headerName: "Rechazos", width: 100 },
  ];

  const getRowId = (row: Devolucion) => {
    return `${row.codCliente}-${row.anno}-${row.mes}-${row.Tipo_Doc}-${row.motivo}`;
  };

  return (
    <CustomGridConsultaDevolucion
      data={data}
      columns={columns}
      title="Dev. por Año, Mes y Documento"
      getRowId={getRowId}
    />
  );
};
