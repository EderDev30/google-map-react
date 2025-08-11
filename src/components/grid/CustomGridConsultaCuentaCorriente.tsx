import { Box } from "@mui/system";
import { DataGrid, GridColDef, esES } from "@mui/x-data-grid";
import { CustomFooter } from "../../custom-mui-components/CustomFooter";
import { DataGridTitle } from "../../custom-mui-components/CustomTitle";
import { CuentaCorriente } from "../../types/client.types";

type CustomGridConsultaCuentaCorrienteProps = {
  data: CuentaCorriente[];
  columns: GridColDef[];
  title: string;
  getRowId: (row: CuentaCorriente) => string;
};

export const CustomGridConsultaCuentaCorriente = (
  props: CustomGridConsultaCuentaCorrienteProps
) => {
  const { data, columns, title, getRowId } = props;

  return (
    <Box
      sx={{
        height: "330px",
        width: "100%",
      }}
    >
      <DataGrid
        rows={data || []}
        columns={columns}
        getRowId={getRowId}
        columnHeaderHeight={32}
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
        hideFooterPagination
        slots={{
          footer: CustomFooter,
          toolbar: DataGridTitle,
        }}
        slotProps={{
          footer: { nroRegistros: data.length },
          toolbar: { title: title },
        }}
      />
    </Box>
  );
};
