import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  Tabs,
  TextField,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Dispatch, SetStateAction, useState } from "react";
import { CustomDialogTitle } from "../../../custom-mui-components/CustomDialogConfig";
import { NewClientTabPanel } from "./NewClientTabPanel";
import TabVentas from "./TabVentas";

type NewClientProps = {
  openDialog: boolean;
  setOpenDialog: Dispatch<SetStateAction<boolean>>;
};

export default function NewClient(props: NewClientProps) {
  const { openDialog, setOpenDialog } = props;

  const [inputTipo, setInputTipo] = useState("");
  const [inputRuc, setInputRuc] = useState("");
  const [inputDni, setInputDni] = useState("");

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const variantTab = useMediaQuery(theme.breakpoints.down("md"))
    ? "scrollable"
    : "fullWidth";

  const [panelValue, setPanelValue] = useState(0);

  const handleOkDialog = () => {
    console.log("ok");
  };

  const handleCloseDialog = (event: object, reason?: string) => {
    if (reason !== "backdropClick") {
      setOpenDialog(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("submit");
  };

  const inputChangeHandler = (
    setFunction: React.Dispatch<React.SetStateAction<string>>,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFunction(event.target.value);
  };

  function tabProps(index: number) {
    return {
      id: `client-tab-${index}`,
      "aria-controls": `new-client-tabpanel-${index}`,
    };
  }

  const handleChangePanelValue = (
    event: React.SyntheticEvent,
    newValue: number
  ) => {
    setPanelValue(newValue);
  };

  return (
    <Dialog
      open={openDialog}
      onClose={handleCloseDialog}
      fullScreen={fullScreen}
      aria-labelledby="alert-dialog-new-client-title"
      aria-describedby="alert-dialog-new-client-description"
      maxWidth="md"
    >
      <CustomDialogTitle
        id="alert-dialog-new-client-title"
        onClose={handleCloseDialog}
      >
        Cliente
      </CustomDialogTitle>
      <DialogContent>
        <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid container item spacing={2} xs={12} sm={8}>
              {/* row: 1 */}
              <Grid item xs={12} sm={4}>
                <TextField
                  name="ruc"
                  required
                  fullWidth
                  id="ruc"
                  label="RUC"
                  autoFocus
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth>
                  <InputLabel id="tipo-label">Tipo</InputLabel>
                  <Select
                    labelId="tipo-label"
                    id="tipo"
                    value={inputTipo}
                    label="Tipo"
                    // onChange={handleChange}
                  >
                    <MenuItem value="Distribuidora">Distribuidora</MenuItem>
                    <MenuItem value="Bodega">Bodega</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField required fullWidth id="dni" label="DNI" name="dni" />
              </Grid>

              {/* row: 2 */}
              <Grid item xs={12} sm={4}>
                <TextField
                  required
                  fullWidth
                  id="apeterno"
                  label="A. Paterno"
                  name="apeterno"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  required
                  fullWidth
                  id="amterno"
                  label="A. Materno"
                  name="amterno"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  required
                  fullWidth
                  id="nombre"
                  label="Nombres"
                  name="nombre"
                />
              </Grid>

              {/* row: 3 */}
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={<Checkbox value="clieCorp" color="primary" />}
                  label="Cliente Coporativo?"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={<Checkbox value="asocCliCorp" color="primary" />}
                  label="Asociar Cliente Coporativo"
                />
              </Grid>
            </Grid>
            <Grid
              container
              item
              spacing={2}
              direction="column"
              justifyContent="center"
              alignItems="center"
              xs={12}
              sm={4}
            >
              <Grid item xs={4}>
                <TextField
                  required
                  fullWidth
                  id="ubicacionx"
                  label="Ubicacion X"
                  name="ubicacionx"
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  required
                  fullWidth
                  id="ubicaciony"
                  label="Ubicacion Y"
                  name="ubicaciony"
                />
              </Grid>
            </Grid>
          </Grid>

          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                variant={variantTab}
                value={panelValue}
                onChange={handleChangePanelValue}
                aria-label="new-client-tabpanel"
              >
                <Tab label="Datos de Ventas" {...tabProps(0)} />
                <Tab label="Direccion" {...tabProps(1)} />
                <Tab label="Datos Financieros" {...tabProps(2)} />
                <Tab label="Datos Contables" {...tabProps(3)} />
                <Tab label="Otros Datos" {...tabProps(4)} />
              </Tabs>
            </Box>
            <NewClientTabPanel value={panelValue} index={0}>
              <TabVentas />
            </NewClientTabPanel>
            <NewClientTabPanel value={panelValue} index={1}>
              Item Two
            </NewClientTabPanel>
            <NewClientTabPanel value={panelValue} index={2}>
              Datos Financieros
            </NewClientTabPanel>
            <NewClientTabPanel value={panelValue} index={3}>
              Datos Contables
            </NewClientTabPanel>
            <NewClientTabPanel value={panelValue} index={4}>
              Otros Datos
            </NewClientTabPanel>
          </Box>

          {/* <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign Up
          </Button> */}
        </Box>
      </DialogContent>
      {/* <DialogActions>
          <Button variant="outlined" onClick={handleCloseDialog}>
            No
          </Button>
          <Button variant="outlined" onClick={handleOkDialog} autoFocus>
            Si
          </Button>
        </DialogActions> */}
    </Dialog>
  );
}
