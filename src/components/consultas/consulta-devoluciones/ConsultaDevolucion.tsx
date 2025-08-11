import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  Grid,
} from "@mui/material";
import { Dispatch, SetStateAction } from "react";
import { CustomDialogTitle } from "../../../custom-mui-components/CustomDialogConfig";
import { ConsultaGridClientes } from "../ConsultaGridClientes";
import { useGetDevolucionesAgrupadas } from "../../../hooks/useClient";
import { Client } from "../../../types/client.types";
import { ConsultaGridDevoluciones } from "./ConsultaGridDevoluciones";
import { ConsultaGridDevolucionesAnio } from "./ConsultaGridDevolucionesAnio";
import { ConsultaGridDevolucionesAnioMes } from "./ConsultaGridDevolucionesAnioMes";
import { ConsultaGridDevolucionesAnioMesDoc } from "./ConsultaGridDevolucionesAnioMesDoc";

type ConsultaDevolucionProps = {
  openDialog: boolean;
  setOpenDialog: Dispatch<SetStateAction<boolean>>;
  clientsInShape: Client[];
};

export const ConsultaDevolucion = (props: ConsultaDevolucionProps) => {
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
    data: dataClientesDevolucionesAgrupadas,
  } = useGetDevolucionesAgrupadas(getClientsIds(clientsInShape));

  const handleCloseDialog = (event: object, reason?: string) => {
    if (reason !== "backdropClick") {
      setOpenDialog(false);
    }
  };

  return (
    <Dialog
      open={openDialog}
      onClose={handleCloseDialog}
      aria-labelledby="alert-dialog-consulta-devoluciones-title"
      aria-describedby="alert-dialog-consulta-devoluciones-description"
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
        id="alert-dialog-consulta-devoluciones-title"
        onClose={handleCloseDialog}
      >
        Devoluciones - Rechazos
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
            <Grid item xs={12} md={6}>
              <ConsultaGridDevoluciones
                data={dataClientesDevolucionesAgrupadas.devoluciones}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <ConsultaGridDevolucionesAnio
                data={dataClientesDevolucionesAgrupadas.devolucionesAnio}
              />
            </Grid>

            {/* row 3 */}
            <Grid item xs={12} md={6}>
              <ConsultaGridDevolucionesAnioMes
                data={dataClientesDevolucionesAgrupadas.devolucionesAnioMes}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <ConsultaGridDevolucionesAnioMesDoc
                data={
                  dataClientesDevolucionesAgrupadas.devolucionesAnioMesDocumento
                }
              />
            </Grid>
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
};
