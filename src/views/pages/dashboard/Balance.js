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
const BalanceStatCard = ({ title, primary, secondary }) => (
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
            value={safeAmt(primary?.value)}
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
const BalanceSection = ({ wallet,currentBalance }) => {
  if (!wallet) return null;

  return (
    <Card title="Balance Summary" style={{ marginTop: 24 }}>
      {/* CURRENT BALANCE */}
      <Card
        styles={{
          body: {
            background: "#7A1826",
            borderRadius: 12,
            padding: 16,
            color: "#fff",
            marginBottom: 16,
          },
        }}
      >
        <Space direction="vertical" size={8}>
          <Space align="center">
            <WalletOutlined />
            <strong style={{ fontSize: 16 }}>Current Balance</strong>
          </Space>

          <Statistic
            value={safeAmt(currentBalance||null)}
            prefix="₹"
            valueStyle={{ fontSize: 28, fontWeight: 800, color: "#fff" }}
          />
        </Space>
      </Card>

      {/* ALL SMALL CARDS (ALIGNED) */}
      <Row gutter={[16, 16]} align="stretch">
        <Col span={6}>
          <BalanceStatCard
            title="Total Balance"
            primary={{ label: "Amount", value: wallet?.total, currency: true }}
          />
        </Col>

        <Col span={6}>
          <BalanceStatCard
            title="Users Balance"
            primary={{ label: "Amount", value: wallet?.users, currency: true }}
          />
        </Col>

        <Col span={6}>
          <BalanceStatCard
            title="Astrologers Balance"
            primary={{ label: "Amount", value: wallet?.astrologers, currency: true }}
          />
        </Col>

        <Col span={6}>
          <BalanceStatCard
            title="Admins Balance"
            primary={{ label: "Amount", value: wallet?.admins, currency: true }}
          />
        </Col>

        
      </Row>
    </Card>
  );
};

export default BalanceSection;
