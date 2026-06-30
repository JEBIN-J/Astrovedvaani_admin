import { Row, Col, Card, Statistic, Space } from "antd";
import {
  WalletOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

/* ---------- SAFE NUMBER ---------- */
const safeAmt = (v) => (typeof v === "number" ? v : 0);

/* ---------- STYLES ---------- */
const titleStyle = { fontSize: 12, color: "#ffd6d9" };
const valueStyle = { fontSize: 16, fontWeight: 700, color: "#fff",whiteSpace: "nowrap" };

/* ---------- UNIFIED SMALL CARD ---------- */
const WalletStatCard = ({ title, primary, secondary }) => (
  <Card
    hoverable
    styles={{
      body: {
        background: "#7A1826",
        borderRadius: 12,
        padding: 12,
        color: "#fff",
        height: "100%",
      },
    }}
  >
    <Space direction="vertical" size={6} style={{ width: "100%" }}>
      <strong>{title}</strong>

      <Row gutter={[8, 6]}>
        {/* PRIMARY */}
        <Col span={12}>
          <Statistic
            title={<span style={titleStyle}>{primary?.label}</span>}
            value={safeAmt(primary.value)}
            prefix={primary?.currency ? "₹" : undefined}
            valueStyle={valueStyle}
          />
        </Col>

        {/* SECONDARY (hidden if not provided) */}
        <Col span={12}>
          {secondary ? (
            <Statistic
              title={<span style={titleStyle}>{secondary?.label}</span>}
              value={safeAmt(secondary?.value)}
              prefix={secondary?.currency ? "₹" : undefined}
              valueStyle={valueStyle}
            />
          ) : (
            <div style={{ height: 48 }} />
          )}
        </Col>
      </Row>
    </Space>
  </Card>
);

/* ---------- MAIN SECTION ---------- */
const WalletSection = ({ wallet }) => {
  if (!wallet) return null;

  return (
    <Card title="Wallet Recharge Summary" style={{ marginTop: 24 }}>
      
     

      {/* ALL SMALL CARDS (ALIGNED) */}
      <Row gutter={[16, 16]} align="stretch">
        <Col span={6}>
          <WalletStatCard
            title="Today"
            primary={{ label: "Amount", value: wallet?.today, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Yesterday"
            primary={{ label: "Amount", value: wallet?.yesterday, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Last Week"
            primary={{ label: "Amount", value: wallet?.lastWeek, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Last Month"
            primary={{ label: "Amount", value: wallet?.lastMonth, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Last 6 Months"
            primary={{ label: "Amount", value: wallet?.last6Month, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Last Year"
            primary={{ label: "Amount", value: wallet?.lastYear, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Lifetime"
            primary={{ label: "Amount", value: wallet?.lifetime, currency: true }}
          />
        </Col>

        <Col span={6}>
          <WalletStatCard
            title="Frequent"
            primary={{
              label: "Amount",
              value: wallet?.frequent?.amount,
              currency: true,
            }}
            secondary={{
              label: "Count",
              value: wallet?.frequent?.count,
            }}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default WalletSection;
