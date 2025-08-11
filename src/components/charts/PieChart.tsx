import React from "react";
import { Chart as ChartJS, ArcElement, Title, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Title, Tooltip, Legend);

type BarChartProps = {
  title: string;
  labels: string[];
  data: number[];
  labelTooltip: string;
};

export const PieChart = (props: BarChartProps) => {
  const { title, labels, data, labelTooltip } = props;

  const options = {
    responsive: true,
    plugins: {
      // legend: {
      //   position: "top" as const,
      // },
      title: {
        display: true,
        text: title,
      },
    },
  };

  const dataChart = {
    labels: labels,
    datasets: [
      {
        label: labelTooltip,
        data: data,
        backgroundColor: [
          "#003f5c",
          "#58508d",
          "#bc5090",
          "#ff6361",
          "#ffa600",
        ],
        hoverOffset: 4,
      },
    ],
  };

  return <Pie options={options} data={dataChart} />;
};
