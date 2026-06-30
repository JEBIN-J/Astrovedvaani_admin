import { Row, Col, Card, Statistic, Space } from "antd";
import {
  MessageOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
  RadarChartOutlined,
  FireOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

/* ---------- SAFE NUMBER ---------- */
const safeAmt = (v) => (typeof v === "number" ? v : 0);

/* ---------- COMMON STYLES ---------- */
const titleStyle = { fontSize: 12, color: "#ffd6d9" };
const valueStyle = { fontSize: 16, fontWeight: 700, color: "#fff",whiteSpace: "nowrap" };

/* ---------- SUMMARY CARD ---------- */
const EarningSummaryCard = ({ data }) => {
  if (!data) return null;

  return (
    <Card
      styles={{
        body: {
          background: "#7A1826",
          borderRadius: 12,
          padding: 14,
          color: "#fff",
        },
      }}
    >
      <Space direction="vertical" size={8} style={{ width: "100%" }}>
        <strong style={{ fontSize: 16 }}>Total Earnings</strong>

        <Row gutter={[12, 8]}>
          <Col span={6}>
            <Statistic
              title={<span style={titleStyle}>Total</span>}
              value={safeAmt(data?.total)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={6}>
            <Statistic
              title={<span style={titleStyle}>Today</span>}
              value={safeAmt(data?.today)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={6}>
            <Statistic
              title={<span style={titleStyle}>Last Week</span>}
              value={safeAmt(data?.lastWeek)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={6}>
            <Statistic
              title={<span style={titleStyle}>Last Month</span>}
              value={safeAmt(data?.lastMonth)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- SERVICE CARD ---------- */
const ServiceEarningCard = ({ title, icon, data }) => {
  if (!data) return null;

  return (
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
        <Space align="center" style={{ justifyContent: "space-between" }}>
          <Space size={6}>
            {icon}
            <strong>{title}</strong>
          </Space>
        </Space>

        <Row gutter={[8, 6]}>
          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Total</span>}
              value={safeAmt(data?.total)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Today</span>}
              value={safeAmt(data?.today)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Last Week</span>}
              value={safeAmt(data?.lastWeek)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Last Month</span>}
              value={safeAmt(data?.lastMonth)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- MAIN SECTION ---------- */
const EarningSection = ({ earning }) => {
  if (!earning) return null;

  return (
    <Card title="Earnings Summary" style={{ marginTop: 24 }}>
      {/* SUMMARY */}
      <EarningSummaryCard data={earning?.summary} />

      {/* BY SERVICE */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={8}>
          <ServiceEarningCard
            title="Chat"
            icon={<MessageOutlined />}
            data={earning?.byService?.CHAT}
          />
        </Col>

        <Col span={8}>
          <ServiceEarningCard
            title="Call"
            icon={<PhoneOutlined />}
            data={earning?.byService?.CALL}
          />
        </Col>

        <Col span={8}>
          <ServiceEarningCard
            title="Video"
            icon={<VideoCameraOutlined />}
            data={earning?.byService?.VIDEO}
          />
        </Col>

        <Col span={8}>
          <ServiceEarningCard
            title="Live"
            icon={<RadarChartOutlined />}
            data={earning?.byService?.LIVE}
          />
        </Col>

        <Col span={8}>
          <ServiceEarningCard
            title="Pooja"
            icon={<FireOutlined />}
            data={earning?.byService?.POOJA}
          />
        </Col>

        <Col span={8}>
          <ServiceEarningCard
            title="Product"
            icon={<ShoppingOutlined />}
            data={earning?.byService?.PRODUCT}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default EarningSection;
