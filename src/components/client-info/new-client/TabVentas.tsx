import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import 'dayjs/locale/en-gb';

export default function TabVentas() {
  return (
    <Grid container spacing={2}>
      {/* row: 1 */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="canal-cliente-label">Canal del Cliente</InputLabel>
          <Select
            labelId="canal-cliente-label"
            id="canal-cliente"
            value=""
            label="Canal del Cliente"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="codigo-atencion-label">Codigo Atencion</InputLabel>
          <Select
            labelId="codigo-atencion-label"
            id="codig-atencion"
            value=""
            label="Codigo Atencion"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      {/* row: 2 */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="vendedor-label">Vendedor</InputLabel>
          <Select
            labelId="vendedor-label"
            id="vendedor"
            value=""
            label="Vendedor"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          fullWidth
          id="orden-visita"
          label="Orden de Visita"
          name="orden-visita"
        />
      </Grid>

      {/* row: 3 */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="visitar-dia-label">Visitar el dia</InputLabel>
          <Select
            labelId="visitar-dia-label"
            id="visitar-dia"
            value=""
            label="Visitar el dia"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}></Grid>

      {/* row: 4 */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="grupo-descuento-label">Grupo Descuento</InputLabel>
          <Select
            labelId="grupo-descuento-label"
            id="grupo-descuento"
            value=""
            label="Grupo Descuento"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControlLabel
          control={<Checkbox value="puntoExhi" color="primary" />}
          label="Es punto de exhibicion?"
        />
      </Grid>

      {/* row: 5 */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="documento-habitual-label">
            Documento Habitual
          </InputLabel>
          <Select
            labelId="documento-habitual-label"
            id="documento-habitual"
            value=""
            label="Documento Habitual"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="grupo-comision-label">Grupo de Comision</InputLabel>
          <Select
            labelId="grupo-comision-label"
            id="grupo-comision"
            value=""
            label="Grupo de Comision"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      {/* row: 6 */}
      <Grid item xs={12} sm={6}>
        <FormControl fullWidth>
          <InputLabel id="tipo-negocio-label">Tipo de negocio</InputLabel>
          <Select
            labelId="tipo-negocio-label"
            id="tipo-negocio"
            value=""
            label="Tipo de negocio"
            // onChange={handleChange}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6}>
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='en-gb'>
          <DatePicker
            label="Fecha de Empadronamiento"
          />
        </LocalizationProvider>
      </Grid>

      {/* row: 7 */}
      <Grid item xs={12} sm={6}>
        <Button variant="contained">Asociacion Linea Vendedor</Button>
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControlLabel
          control={<Checkbox value="habiProg" color="primary" />}
          label="Habilitar Programacion"
        />
      </Grid>
    </Grid>
  );
}
