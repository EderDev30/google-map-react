import { useGetClientDevoluciones } from "../../hooks/useClient";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import BarChart from "../charts/BarChart";
import { ChartData, ChartDataset } from "chart.js";

type ClientInfoVentasProps = {
  clientId: string;
};

export default function ClientInfoVentas(props: ClientInfoVentasProps) {
  const { clientId } = props;
  const {
    status,
    error,
    data: dataDevoluciones,
  } = useGetClientDevoluciones(clientId);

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
    dataDevoluciones.length === 0 ||
    dataDevoluciones === undefined ||
    dataDevoluciones === null
  ) {
    return <div>No hay datos de Devoluciones</div>;
  }

  // const last3Months = dataDevoluciones!.slice(-3);
  // const dataDevolucionesChart = last3Months.map(
  //   (devolucion) => devolucion.Total
  // );
  // const labels = last3Months.map(
  //   (devolucion) => `${devolucion.anno}-${devolucion.mes}`
  // );

  // formatear data para stacked chart
  const formatData: Record<string, number[]> = {};

  const AnioMes = dataDevoluciones.map((data) => `${data.anno}-${data.mes}`);
  const uniqueAnioMes = [...new Set(AnioMes)];
  const last3Months = uniqueAnioMes.slice(-3);
  const filteredData = dataDevoluciones.filter((data) =>
    last3Months.includes(`${data.anno}-${data.mes}`)
  );
  const filteredMotivo = filteredData.map((data) => data.motivo.trim());
  const uniqueMotivo = [...new Set(filteredMotivo)];

  for (const motivo of uniqueMotivo) {
    formatData[motivo] = [];
    let dataTotal: number[] = [];
    for (const date of last3Months) {
      let existDateMotivo = false;
      for (const data of filteredData) {
        if (
          `${data.anno}-${data.mes}` === date &&
          data.motivo.trim() === motivo
        ) {
          existDateMotivo = true;
          dataTotal.push(data.Total);
        }
      }
      if (!existDateMotivo) {
        dataTotal.push(0);
      }
    }
    formatData[motivo] = dataTotal;
  }

  const labels = last3Months;
  const colors = ["#3d207f", "#6399e7", "#adce37", "#fdcd38", "#e87452"];

  const getColor = () => {
    const colorIndex = Math.floor(Math.random() * colors.length);
    const color = colors[colorIndex];
    colors.splice(colorIndex, 1);
    return color;
  };

  const datasets: ChartDataset<"bar">[] = [];

  for (const [key, value] of Object.entries(formatData)) {
    datasets.push({
      label: key,
      data: value,
      backgroundColor: getColor(),
    });
  }

  const dataChart: ChartData<"bar"> = {
    labels,
    datasets: datasets,
  };

  return (
    <BarChart
      title="Evolución de Devoluciones"
      stacked={true}
      data={dataChart}
    />
  );
}
