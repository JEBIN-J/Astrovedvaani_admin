import { Row, Col, Card, Statistic, Space, Tag } from "antd";
import {
  MessageOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
  RadarChartOutlined,
} from "@ant-design/icons";

/* ---------- SAFE NUMBER ---------- */
const safeNum = (v) => (typeof v === "number" ? v : 0);

/* ---------- COMMON STAT STYLE ---------- */
const statTitle = (text) => (
  <span style={{ color: "#fff", fontSize: 12 }}>{text}</span>
);

const statValue = {fontSize: 16, fontWeight: 700, color: "#fff",whiteSpace: "nowrap"};

/* ---------- CHAT / CALL / VIDEO CARD ---------- */
const CommCard = ({ title, icon, data }) => {
  if (!data) return null;

  return (
    <Card
      hoverable
      styles={{
        body: {
          background: "#7A1826",
          color: "#fff",
          borderRadius: 12,
          padding: 12,
          height: "100%",
        },
      }}
    >
      <Space direction="vertical" size={6} style={{ width: "100%" }}>
        {/* HEADER */}
        <Space style={{ justifyContent: "space-between", width: "100%" }}>
          <Space size={6} align="center">
            {icon}
            <strong style={{ color: "#fff" }}>{title}</strong>
          </Space>
          <Tag color="gold">{safeNum(data?.total)}</Tag>
        </Space>

        {/* STATS */}
        <Row gutter={[8, 6]}>
          <Col span={8}>
            <Statistic
              title={statTitle("Completed")}
              value={safeNum(data?.completed)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Pending")}
              value={safeNum(data?.pending)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Rejected")}
              value={safeNum(data?.rejected)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={statTitle("Minutes")}
              value={safeNum(data?.total_minutes)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={12}>
            <Statistic
              title={statTitle("Amount")}
              value={safeNum(data?.total_amount)}
              prefix="₹"
              valueStyle={statValue}
            />
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- LIVE CARD ---------- */
const LiveCard = ({ data }) => {
  if (!data) return null;

  return (
    <Card
      hoverable
      styles={{
        body: {
          background: "#7A1826",
          color: "#fff",
          borderRadius: 12,
          padding: 12,
        },
      }}
    >
      <Space direction="vertical" size={6} style={{ width: "100%" }}>
        {/* HEADER */}
        <Space style={{ justifyContent: "space-between", width: "100%" }}>
          <Space size={6} align="center">
            <RadarChartOutlined />
            <strong style={{ color: "#fff" }}>LIVE</strong>
          </Space>
          <Tag color="gold">{safeNum(data?.total)}</Tag>
        </Space>

        {/* STATS */}
        <Row gutter={[8, 6]}>
          <Col span={8}>
            <Statistic
              title={statTitle("Live Now")}
              value={safeNum(data?.live_now)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Completed")}
              value={safeNum(data?.completed)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Viewers")}
              value={safeNum(data?.total_viewers)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Comments")}
              value={safeNum(data?.comment_count)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Gifts")}
              value={safeNum(data?.gift_count)}
              valueStyle={statValue}
            />
          </Col>

          <Col span={8}>
            <Statistic
              title={statTitle("Gift Amount")}
              value={safeNum(data?.gift_total_amount)}
              prefix="₹"
              valueStyle={statValue}
            />
          </Col>
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- MAIN SECTION ---------- */
const CommunicationSection = ({ communication }) => {
  if (!communication) return null;

  return (
    <Card title="Communication Summary">
      {/* TOP ROW */}
      <Row gutter={[16, 16]}>
        <Col span={8}>
          <CommCard
            title="CHAT"
            icon={<MessageOutlined />}
            data={communication?.chat}
          />
        </Col>

        <Col span={8}>
          <CommCard
            title="CALL"
            icon={<PhoneOutlined />}
            data={communication?.call}
          />
        </Col>

        <Col span={8}>
          <CommCard
            title="VIDEO"
            icon={<VideoCameraOutlined />}
            data={communication?.video}
          />
        </Col>
      </Row>

      {/* LIVE BELOW */}
      {communication?.live && (
        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col span={24}>
            <LiveCard data={communication?.live} />
          </Col>
        </Row>
      )}
    </Card>
  );
};

export default CommunicationSection;
