import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  Grid,
} from "@mui/material";
import { Dispatch, SetStateAction } from "react";
import { CustomDialogTitle } from "../../../custom-mui-components/CustomDialogConfig";
import { ConsultaGridArticulos } from "./ConsultaGridArticulos";
import { ConsultaGridArticulosAnioMes } from "./ConsultaGridArticulosAnioMes";
import { ConsultaGridArticulosAnioMesDoc } from "./ConsultaGridArticulosAnioMesDoc";
import { ConsultaGridClientes } from "../ConsultaGridClientes";
import { ConsultaGridVentas } from "./ConsultaGridVentas";
import { ConsultaGridVentasAnioMes } from "./ConsultaGridVentasAnioMes";
import { ConsultaGridVentasAnioMesDoc } from "./ConsultaGridVentasAnioMesDoc";
import { useGetClientesVentasAgrupadas } from "../../../hooks/useClient";
import { Client } from "../../../types/client.types";

type ConsultaVentaProps = {
  openDialog: boolean;
  setOpenDialog: Dispatch<SetStateAction<boolean>>;
  clientsInShape: Client[];
};

export const ConsultaVenta = (props: ConsultaVentaProps) => {
  const { openDialog, setOpenDialog, clientsInShape } = props;

  const getClientsIds = (data: Client[]): string[] => {
    let clientsIds: string[] = [];
    for (let client of data) {
      clientsIds.push(client.cid_clie);
    }
    return [...new Set(clientsIds)];
  };

  const {
    status,
    error,
    data: dataClientesVentasAgrupadas,
  } = useGetClientesVentasAgrupadas(getClientsIds(clientsInShape));

  const handleCloseDialog = (event: object, reason?: string) => {
    if (reason !== "backdropClick") {
      setOpenDialog(false);
    }
  };

  return (
    <Dialog
      open={openDialog}
      onClose={handleCloseDialog}
      aria-labelledby="alert-dialog-consulta-ventas-title"
      aria-describedby="alert-dialog-consulta-ventas-description"
      maxWidth={false}
      sx={{
        "& .MuiDialog-container": {
          "& .MuiPaper-root": {
            width: "1200px",
            maxWidth: "1200px", // Set your width here
          },
        },
      }}
    >
      <CustomDialogTitle
        id="alert-dialog-consulta-ventas-title"
        onClose={handleCloseDialog}
      >
        Consulta Ventas
      </CustomDialogTitle>
      <DialogContent>
        {status === "loading" && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              my: 5,
              minWidth: 300,
            }}
          >
            <CircularProgress />
          </Box>
        )}
        {status === "error" && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              my: 5,
              minWidth: 300,
            }}
          >
            <p>Error: {JSON.stringify(error)}</p>
          </Box>
        )}
        {status === "success" && (
          <Grid container spacing={2}>
            {/* row 1 */}
            <Grid item xs={12}>
              <ConsultaGridClientes data={clientsInShape} />
            </Grid>

            {/* row 2 */}
            <Grid item xs={12} md={5}>
              <ConsultaGridVentas
                data={dataClientesVentasAgrupadas.ventaAnio}
              />
            </Grid>
            <Grid item xs={12} md={7}>
              <ConsultaGridArticulos
                data={dataClientesVentasAgrupadas.articulo}
              />
            </Grid>

            {/* row 3 */}
            <Grid item xs={12} md={5}>
              <ConsultaGridVentasAnioMes
                data={dataClientesVentasAgrupadas.ventaAnioMes}
              />
            </Grid>
            <Grid item xs={12} md={7}>
              <ConsultaGridArticulosAnioMes
                data={dataClientesVentasAgrupadas.articuloAnioMes}
              />
            </Grid>

            {/* row 4 */}
            <Grid item xs={12} md={5}>
              <ConsultaGridVentasAnioMesDoc
                data={dataClientesVentasAgrupadas.ventaAnioMesDocu}
              />
            </Grid>
            <Grid item xs={12} md={7}>
              <ConsultaGridArticulosAnioMesDoc
                data={dataClientesVentasAgrupadas.articuloAnioMesDocu}
              />
            </Grid>
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
};
