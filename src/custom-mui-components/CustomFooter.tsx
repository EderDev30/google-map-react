import { Box } from "@mui/material";
import { GridSlotsComponentsProps } from "@mui/x-data-grid";

declare module "@mui/x-data-grid" {
  interface FooterPropsOverrides {
    nroRegistros: number;
  }
}

export const CustomFooter = (
  props: NonNullable<GridSlotsComponentsProps["footer"]>
) => {
  return (
    <Box sx={{ p: 1, display: "flex", justifyContent: "flex-end" }}>
      {`Nro. Registros: ${props.nroRegistros}`}
    </Box>
  );
};
