import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type BarChartProps = {
  title: string;
  data: ChartData<"bar">;
  stacked: boolean;
};

export default function BarChart(props: BarChartProps) {
  const { title, data, stacked } = props;

  // hide top legend chartjs
  const options = {
    responsive: true,
    scales: {
      x: {
        stacked: stacked,
      },
      y: {
        stacked: stacked,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: title,
      },
    },
  };

  return <Bar options={options} data={data} />;
}
