import { Client } from "../../types/client.types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Card, CardHeader, CardActions, CardContent } from "@mui/material";

type ClientInfoProps = {
  client: Client;
};

export default function ClientInfo(props: ClientInfoProps) {
  const { client } = props;

  return (
    <Card sx={{ minWidth: 300, maxWidth: 600 }}>
      <CardContent>
        <Typography variant="h5">
          {client.cid_clie + " - " + client.cnomb_clie}
        </Typography>
        <Typography variant="body1" sx={{ mt: "10px" }} color="text.secondary">
          {client.mdirec_env}
        </Typography>

        <Box sx={{ borderBottom: 2, borderColor: "black", my: "10px" }} />

        <Typography sx={{ mb: 1.5 }}>
          <strong>Vendedor:</strong> {client.nombre_vendedor}
          <br />
          <strong>Telefonos:</strong>{" "}
          {client.ctelef1_clie + " - " + client.ctelef2_clie}
          <br />
          <strong>Ruc:</strong> {client.cruc_clie}
          <br />
          <strong>Dni:</strong> {client.cdocumento_dni}
          <br />
          <strong>Corporativo:</strong> {client.cid_cliente_corp}
          <br />
          <strong>Giro:</strong> {client.descripcion_giro}
          <br />
          <strong>Negocio:</strong> {client.cnegocio}
          <br />
          <strong>Visita:</strong> {client.cvisita}
          <br />
          <strong>Linea:</strong> {client.desc_linea}
        </Typography>
      </CardContent>
    </Card>
  );
}
