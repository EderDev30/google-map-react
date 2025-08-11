import { useGetClientMotivosDevoluciones } from "../../hooks/useClient";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { PieChart } from "../charts/PieChart";

type ClientInfoMotivoDevolucionProps = {
  clientId: string;
};

export default function ClientInfoMotivoDevolucion(
  props: ClientInfoMotivoDevolucionProps
) {
  const { clientId } = props;
  const {
    status,
    error,
    data: dataMotivos,
  } = useGetClientMotivosDevoluciones(clientId);

  if (status === "loading") {
    return (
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
    );
  }

  if (status === "error") {
    return <div>Error: {JSON.stringify(error)}</div>;
  }

  if (
    dataMotivos.length === 0 ||
    dataMotivos === undefined ||
    dataMotivos === null
  ) {
    return <div>No hay datos de Motivos Devoluciones</div>;
  }

  const dataMotivosChart = dataMotivos.map((motivo) => motivo.Total);
  const labels = dataMotivos.map((motivo) => motivo.motivo);

  return (
    <PieChart
      title="Distribución de Motivos"
      labels={labels}
      data={dataMotivosChart}
      labelTooltip="Soles"
    />
  );
}
