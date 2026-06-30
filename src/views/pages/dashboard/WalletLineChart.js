import { Card } from "antd";
import { Line } from "@ant-design/plots";

/* ---------- SAFE NUMBER ---------- */
const safeNum = (v) => (typeof v === "number" ? v : 0);

const WalletLineChart = ({ wallet }) => {
  if (!wallet) return null;

  const data = [
    { label: "Yesterday", value: safeNum(wallet.yesterday) },
    { label: "Today", value: safeNum(wallet.today) },
    { label: "Last Week", value: safeNum(wallet.lastWeek) },
    { label: "Last Month", value: safeNum(wallet.lastMonth) },
    { label: "Last 6 Months", value: safeNum(wallet.last6Month) },
    { label: "Last Year", value: safeNum(wallet.lastYear) },
    { label: "Lifetime", value: safeNum(wallet.lifetime) },
  ];

  const config = {
    data,
    xField: "label",
    yField: "value",
    smooth: true,
    autoFit: true,
    height: 240,
    point: {
      size: 5,
      shape: "circle",
    },
    lineStyle: {
      lineWidth: 3,
    },
    color: "#1C3A70",
    tooltip: {
      showMarkers: true,
      formatter: (datum) => ({
        name: "Amount",
        value: `₹ ${datum.value}`,
      }),
    },
    xAxis: {
      label: {
        autoRotate: false,
      },
    },
    yAxis: {
      label: {
        formatter: (v) => `₹ ${v}`,
      },
    },
  };

  return (
    <Card
      title="Wallet Trend"
      style={{ marginTop: 24 }}
    >
      <Line {...config} />
    </Card>
  );
};

export default WalletLineChart;
