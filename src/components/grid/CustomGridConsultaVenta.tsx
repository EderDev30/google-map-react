import { Box } from "@mui/system";
import { DataGrid, GridColDef, esES } from "@mui/x-data-grid";
import { CustomFooter } from "../../custom-mui-components/CustomFooter";
import { DataGridTitle } from "../../custom-mui-components/CustomTitle";
import { Articulo, Venta } from "../../types/client.types";

type CustomGridConsultaVentaProps = {
  data: Venta[] | Articulo[];
  columns: GridColDef[];
  title: string;
  getRowId: (row: Venta | Articulo) => string;
};

export const CustomGridConsultaVenta = (
  props: CustomGridConsultaVentaProps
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
