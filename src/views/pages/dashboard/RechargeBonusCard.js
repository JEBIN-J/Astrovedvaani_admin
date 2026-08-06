import { Row, Col, Card, Statistic, Space } from "antd";
import {
  CreditCardOutlined,
  DollarOutlined,
  GiftOutlined,
  WalletOutlined,
  PercentageOutlined,
} from "@ant-design/icons";

/* ---------- SAFE NUMBER ---------- */
const safeAmt = (v) => (typeof v === "number" ? v : 0);

/* ---------- COMMON STYLES ---------- */
const titleStyle = { fontSize: 12, color: "#ffd6d9" };
const valueStyle = { fontSize: 16, fontWeight: 700, color: "#fff", whiteSpace: "nowrap" };

/* ---------- OVERALL SUMMARY CARD ---------- */
const RechargeBonusSummaryCard = ({ data }) => {
  if (!data) return null;

  return (
    <Card
      styles={{
        body: {
          background: "#1C3A70",
          borderRadius: 12,
          padding: 14,
          color: "#fff",
        },
      }}
    >
      <Space direction="vertical" size={8} style={{ width: "100%" }}>
        <strong style={{ fontSize: 16 }}>Recharge Card Bonus Summary</strong>

        <Row gutter={[12, 8]}>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Total Recharges</span>}
              value={safeAmt(data?.totalRecharges)}
              valueStyle={valueStyle}
            />
          </Col>

          {/* <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Amount Paid</span>}
              value={safeAmt(data?.totalAmountPaid)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col> */}

          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Bonus Given</span>}
              value={safeAmt(data?.totalBonusGiven)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          {/* <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Total Credited</span>}
              value={safeAmt(data?.totalCredited)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col> */}
{/* 
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Bonus %</span>}
              value={safeAmt(data?.bonusPercentage)}
              suffix="%"
              precision={2}
              valueStyle={valueStyle}
            />
          </Col> */}
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- MAIN SECTION ---------- */
const RechargeCardBonusSection = ({ rechargeCardBonusSummary }) => {
  if (!rechargeCardBonusSummary) return null;

  return (
    <Card title="Recharge Card Bonus" style={{ marginTop: 24 }}>
      <RechargeBonusSummaryCard data={rechargeCardBonusSummary?.overall} />
    </Card>
  );
};

export default RechargeCardBonusSection;