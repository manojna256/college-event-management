import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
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

function AnalyticsChart() {

  const events =
    JSON.parse(
      localStorage.getItem("events")
    ) || [];

  const labels =
    events.map((event) => event.title);

  const registrations =
    events.map(
      (event) => event.registeredCount
    );

  const data = {

    labels,

    datasets: [

      {
        label: "Registrations",

        data: registrations,

        borderWidth: 1
      }
    ]
  };

  const options = {

    responsive: true,

    plugins: {

      legend: {
        position: "top"
      },

      title: {

        display: true,

        text: "Event Registration Analytics"
      }
    }
  };

  return (

    <div className="card shadow border-0 p-4">

      <Bar
        data={data}
        options={options}
      />

    </div>

  );
}

export default AnalyticsChart;