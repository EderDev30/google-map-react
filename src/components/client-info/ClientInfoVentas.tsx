import { useGetClientVentas } from "../../hooks/useClient";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import BarChart from "../charts/BarChart";
import { ChartData } from "chart.js";

type ClientInfoVentasProps = {
  clientId: string;
};

export default function ClientInfoVentas(props: ClientInfoVentasProps) {
  const { clientId } = props;
  const { status, error, data: dataVentas } = useGetClientVentas(clientId);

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
    dataVentas.length === 0 ||
    dataVentas === undefined ||
    dataVentas === null
  ) {
    return <div>No hay datos de Ventas</div>;
  }

  const last3Months = dataVentas!.slice(-3);
  const dataVentasChart = last3Months.map((venta) => venta.total);
  const labels = last3Months.map((venta) => `${venta.anno}-${venta.mes}`);

  const dataChart: ChartData<"bar"> = {
    labels,
    datasets: [
      {
        data: dataVentasChart,
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };

  return (
    <BarChart stacked={false} title="Evolución de Ventas" data={dataChart} />
  );
}
