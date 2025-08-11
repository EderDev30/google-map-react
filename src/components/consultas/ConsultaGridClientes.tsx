import { Box } from "@mui/material";
import { DataGrid, esES } from "@mui/x-data-grid";
import { CustomFooter } from "../../custom-mui-components/CustomFooter";
import { Client } from "../../types/client.types";

type ConsultaGridClientesProps = {
  data: Client[];
};

export const ConsultaGridClientes = ({ data }: ConsultaGridClientesProps) => {
  const columns = [
    { field: "cid_clie", headerName: "Codigo", width: 100 },
    { field: "cnomb_clie", headerName: "Nombre Cliente", width: 300 },
    { field: "cruc_clie", headerName: "R.U.C.", width: 120 },
    { field: "cdocumento_dni", headerName: "D.N.I.", width: 100 },
    { field: "mdirec_env", headerName: "Direccion", width: 300 },
    { field: "ctelef1_clie", headerName: "Telefono", width: 100 },
    { field: "nombre_contacto", headerName: "Contacto", width: 100 },
  ];

  return (
    <Box
      sx={{
        maxHeight: "365px",
        width: "100%",
      }}
    >
      <DataGrid
        rows={data || []}
        columns={columns}
        autoHeight
        getRowId={(row) => row.codRow}
        columnHeaderHeight={32}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        hideFooterPagination
        slots={{
          footer: CustomFooter,
        }}
        slotProps={{
          footer: { nroRegistros: data.length },
        }}
      />
    </Box>
  );
};
