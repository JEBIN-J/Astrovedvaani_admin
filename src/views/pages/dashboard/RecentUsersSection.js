import { Row, Col, Card, Statistic, Space } from "antd";
import {
  UserOutlined,
  StarOutlined,
  ShopOutlined,
  CrownOutlined,
} from "@ant-design/icons";

/* ---------- SAFE NUMBER ---------- */
const safeNum = (v) => (typeof v === "number" ? v : 0);

/* ---------- STYLES ---------- */
const titleStyle = { fontSize: 12, color: "#ffd6d9" };
const valueStyle = { fontSize: 16, fontWeight: 700, color: "#fff",whiteSpace: "nowrap" };

/* ---------- SMALL CARD ---------- */
const UserStatCard = ({ title, icon, value }) => (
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
    <Space direction="vertical" size={6}>
      <Space align="center">
        {icon}
        <strong>{title}</strong>
      </Space>

      <Statistic
        value={safeNum(value)}
        valueStyle={valueStyle}
      />
    </Space>
  </Card>
);

/* ---------- MAIN SECTION ---------- */
const RecentUsersSection = ({ recentUsers }) => {
  if (!recentUsers) return null;

  const { totals, joined } = recentUsers;

  return (
    <Card title="Recent Users" style={{ marginTop: 24 }}>
      {/* TOTALS */}
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <UserStatCard
            title="Users"
            icon={<UserOutlined />}
            value={totals?.users}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Astrologers"
            icon={<StarOutlined />}
            value={totals?.astrologers}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Vendors"
            icon={<ShopOutlined />}
            value={totals?.vendors}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Admins"
            icon={<CrownOutlined />}
            value={totals?.admins}
          />
        </Col>
      </Row>

      {/* JOINED RECENTLY */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={6}>
          <UserStatCard
            title="Today"
            icon={<UserOutlined />}
            value={joined?.today}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Yesterday"
            icon={<UserOutlined />}
            value={joined?.yesterday}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Last Week"
            icon={<UserOutlined />}
            value={joined?.lastWeek}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Last Month"
            icon={<UserOutlined />}
            value={joined?.lastMonth}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Last 6 Months"
            icon={<UserOutlined />}
            value={joined?.last6Months}
          />
        </Col>

        <Col span={6}>
          <UserStatCard
            title="Last Year"
            icon={<UserOutlined />}
            value={joined?.lastYear}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default RecentUsersSection;
