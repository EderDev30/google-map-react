import { Box, Typography } from "@mui/material";
import { GridSlotsComponentsProps } from "@mui/x-data-grid";

declare module "@mui/x-data-grid" {
  interface ToolbarPropsOverrides {
    title: string;
  }
}

export const DataGridTitle = (
  props: NonNullable<GridSlotsComponentsProps["toolbar"]>
) => {
  return (
    <Box
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant="h5">{props.title}</Typography>
    </Box>
  );
};
