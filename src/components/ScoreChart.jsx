import Chart from "react-apexcharts";
const ScoreChart = ({ columnSums, players }) => {
  const chartHeight = 200;

  const options = {
    chart: {
      type: "bar",
      height: chartHeight,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        columnWidth: "45%",
        borderRadius: 4,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: players.map((p, i) => p.p_name || `Player ${i + 1}`),
    },
    yaxis: {
      title: { text: "Total Score" },
    },
    theme: { mode: "light" },
  };

  return (
    <>
      <h5 className="text-lg font-bold mb-2">Player Scores</h5>
      <div className="bg-gray-200 w-full">
        <Chart
          options={options}
          series={[{ name: "Score", data: columnSums }]}
          type="bar"
          height={chartHeight}
        />
      </div>
    </>
  );
};

export default ScoreChart;
