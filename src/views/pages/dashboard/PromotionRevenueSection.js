import { Row, Col, Card, Statistic, Space } from "antd";
import {
  MessageOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
  RiseOutlined,
} from "@ant-design/icons";

/* ---------- SAFE NUMBER ---------- */
const safeAmt = (v) => (typeof v === "number" ? v : 0);

/* ---------- COMMON STYLES ---------- */
const titleStyle = { fontSize: 12, color: "#ffd6d9" };
const valueStyle = {
  fontSize: 16,
  fontWeight: 700,
  color: "#fff",
  whiteSpace: "nowrap",
};

/* ---------- COMBINED SUMMARY CARD ---------- */
const PromotionSummaryCard = ({ data }) => {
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
        <strong style={{ fontSize: 16 }}>
          <RiseOutlined style={{ marginRight: 8 }} />
          Combined Promotion Revenue
        </strong>

        <Row gutter={[12, 8]}>
          {/* TOTAL */}
          <Col span={24}>
            <div style={{ marginBottom: 4, fontSize: 13, opacity: 0.9 }}>
              Total
            </div>
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Revenue</span>}
              value={safeAmt(data?.total?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Admin Earning</span>}
              value={safeAmt(data?.total?.adminEarning)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Sessions</span>}
              value={safeAmt(data?.total?.sessions)}
              valueStyle={valueStyle}
            />
          </Col>

          {/* TODAY */}
          <Col span={24} style={{ marginTop: 8 }}>
            <div style={{ marginBottom: 4, fontSize: 13, opacity: 0.9 }}>
              Today
            </div>
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Revenue</span>}
              value={safeAmt(data?.today?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Admin Earning</span>}
              value={safeAmt(data?.today?.adminEarning)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Sessions</span>}
              value={safeAmt(data?.today?.sessions)}
              valueStyle={valueStyle}
            />
          </Col>

          {/* YESTERDAY */}
          <Col span={24} style={{ marginTop: 8 }}>
            <div style={{ marginBottom: 4, fontSize: 13, opacity: 0.9 }}>
              Yesterday
            </div>
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Revenue</span>}
              value={safeAmt(data?.yesterday?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Admin Earning</span>}
              value={safeAmt(data?.yesterday?.adminEarning)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Sessions</span>}
              value={safeAmt(data?.yesterday?.sessions)}
              valueStyle={valueStyle}
            />
          </Col>

          {/* LAST WEEK */}
          <Col span={24} style={{ marginTop: 8 }}>
            <div style={{ marginBottom: 4, fontSize: 13, opacity: 0.9 }}>
              Last Week
            </div>
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Revenue</span>}
              value={safeAmt(data?.lastWeek?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Admin Earning</span>}
              value={safeAmt(data?.lastWeek?.adminEarning)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Sessions</span>}
              value={safeAmt(data?.lastWeek?.sessions)}
              valueStyle={valueStyle}
            />
          </Col>

          {/* LAST MONTH */}
          <Col span={24} style={{ marginTop: 8 }}>
            <div style={{ marginBottom: 4, fontSize: 13, opacity: 0.9 }}>
              Last Month
            </div>
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Revenue</span>}
              value={safeAmt(data?.lastMonth?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Admin Earning</span>}
              value={safeAmt(data?.lastMonth?.adminEarning)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={8}>
            <Statistic
              title={<span style={titleStyle}>Sessions</span>}
              value={safeAmt(data?.lastMonth?.sessions)}
              valueStyle={valueStyle}
            />
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- MODE CARD (CHAT / VIDEO / CALL) ---------- */
const PromotionModeCard = ({ title, icon, data }) => {
  if (!data) return null;

  return (
    <Card
      hoverable
      styles={{
        body: {
          background: "#1C3A70",
          borderRadius: 12,
          padding: 12,
          color: "#fff",
          height: "100%",
        },
      }}
    >
      <Space direction="vertical" size={6} style={{ width: "100%" }}>
        <Space align="center">
          {icon}
          <strong>{title}</strong>
        </Space>

        <Row gutter={[8, 6]}>
          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Total Revenue</span>}
              value={safeAmt(data?.total?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Admin Earning</span>}
              value={safeAmt(data?.total?.adminEarning)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Today</span>}
              value={safeAmt(data?.today?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Yesterday</span>}
              value={safeAmt(data?.yesterday?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Last Week</span>}
              value={safeAmt(data?.lastWeek?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>
          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Last Month</span>}
              value={safeAmt(data?.lastMonth?.revenue)}
              prefix="₹"
              valueStyle={valueStyle}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={<span style={titleStyle}>Total Sessions</span>}
              value={safeAmt(data?.total?.sessions)}
              valueStyle={valueStyle}
            />
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- MAIN SECTION ---------- */
const PromotionRevenueSection = ({ promotionRevenue }) => {
  console.log("PromotionRevenueSection prop:", promotionRevenue);

  if (!promotionRevenue) {
    console.log("promotionRevenue is missing / null");
    return null;
  }

  return (
    <Card title="Promotion Revenue" style={{ marginTop: 24 }}>
      {/* COMBINED SUMMARY */}
      <PromotionSummaryCard data={promotionRevenue?.combined} />

      {/* BY MODE */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={8}>
          <PromotionModeCard
            title="Chat"
            icon={<MessageOutlined />}
            data={promotionRevenue?.byMode?.CHAT}
          />
        </Col>

        <Col span={8}>
          <PromotionModeCard
            title="Video"
            icon={<VideoCameraOutlined />}
            data={promotionRevenue?.byMode?.VIDEO}
          />
        </Col>

        <Col span={8}>
          <PromotionModeCard
            title="Call"
            icon={<PhoneOutlined />}
            data={promotionRevenue?.byMode?.CALL}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default PromotionRevenueSection;