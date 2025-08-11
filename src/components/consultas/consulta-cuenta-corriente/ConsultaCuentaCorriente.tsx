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
import { useGetCuentasCorrientesAgrupadas } from "../../../hooks/useClient";
import { Client } from "../../../types/client.types";
import { ConsultaGridCuentasCorrientes } from "./ConsultaGridCuentasCorrientes";
import { ConsultaGridCuentasCorrientesAnio } from "./ConsultaGridCuentasCorrientesAnio";
import { ConsultaGridCuentasCorrientesAnioMes } from "./ConsultaGridCuentasCorrientesAnioMes";
import { ConsultaGridCuentasCorrienteAnioMesDoc } from "./ConsultaGridCuentasCorrientesAnioMesDoc";

type ConsultaCuentaCorrienteProps = {
  openDialog: boolean;
  setOpenDialog: Dispatch<SetStateAction<boolean>>;
  clientsInShape: Client[];
};

export const ConsultaCuentaCorriente = (
  props: ConsultaCuentaCorrienteProps
) => {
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
    data: dataClientesCuentasCorrientes,
  } = useGetCuentasCorrientesAgrupadas(getClientsIds(clientsInShape));

  const handleCloseDialog = (event: object, reason?: string) => {
    if (reason !== "backdropClick") {
      setOpenDialog(false);
    }
  };

  return (
    <Dialog
      open={openDialog}
      onClose={handleCloseDialog}
      aria-labelledby="alert-dialog-consulta-cuentas-corrientes-title"
      aria-describedby="alert-dialog-consulta-cuentas-corrientes-description"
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
        id="alert-dialog-consulta-cuentas-corrientes-title"
        onClose={handleCloseDialog}
      >
        Cuenta Corriente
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
              <ConsultaGridCuentasCorrientes
                data={dataClientesCuentasCorrientes.cuentasCorrientes}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <ConsultaGridCuentasCorrientesAnio
                data={dataClientesCuentasCorrientes.cuentasCorrientesAnio}
              />
            </Grid>

            {/* row 3 */}
            <Grid item xs={12} md={6}>
              <ConsultaGridCuentasCorrientesAnioMes
                data={dataClientesCuentasCorrientes.cuentasCorrientesAnioMes}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <ConsultaGridCuentasCorrienteAnioMesDoc
                data={
                  dataClientesCuentasCorrientes.cuentasCorrientesAnioMesDocumento
                }
              />
            </Grid>
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
};
