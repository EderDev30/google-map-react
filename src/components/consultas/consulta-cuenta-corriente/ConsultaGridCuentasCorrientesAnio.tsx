import { GridColDef } from "@mui/x-data-grid";
import { CuentaCorriente } from "../../../types/client.types";
import { CustomGridConsultaCuentaCorriente } from "../../grid/CustomGridConsultaCuentaCorriente";

type ConsultaGridCuentasCorrientesAnioProps = {
  data: CuentaCorriente[];
};

export const ConsultaGridCuentasCorrientesAnio = ({
  data,
}: ConsultaGridCuentasCorrientesAnioProps) => {
  const ofi = "01";
  const cia = "1";

  const columns: GridColDef[] = [
    { field: "Cia", headerName: "Cia", width: 50, valueGetter: () => cia },
    { field: "Oficina", headerName: "Ofi", width: 50, valueGetter: () => ofi },
    { field: "codCliente", headerName: "Codigo", width: 100 },
    { field: "anno", headerName: "Año", width: 70 },
    { field: "Mon", headerName: "Mon", width: 50 },
    { field: "nmonto", headerName: "Importe", width: 100 },
    { field: "npagos", headerName: "Pagos", width: 100 },
    { field: "nsaldo", headerName: "Saldos", width: 100 },
  ];

  const getRowId = (row: CuentaCorriente) => {
    return `${row.codCliente}-${row.anno}`;
  };

  return (
    <CustomGridConsultaCuentaCorriente
      data={data}
      columns={columns}
      title="Por Cliente y Año"
      getRowId={getRowId}
    />
  );
};
