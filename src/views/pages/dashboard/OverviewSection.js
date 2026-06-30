import { Row, Col, Card, Statistic, Tag, Space } from "antd";
import {
  UserOutlined,
  StarOutlined,
  ShopOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import { Pie } from "@ant-design/plots";

/* ---------- SAFE NUMBER ---------- */
const safeNum = (v) => (typeof v === "number" ? v : 0);

/* ---------- STAT STYLE ---------- */
const statTitle = (text) => (
  <span style={{ fontSize: 12, color: "#ffd6d9" }}>{text}</span>
);

const statValue = { fontSize: 16, fontWeight: 700, color: "#fff",whiteSpace: "nowrap"};

/* ---------- REUSABLE CARD ---------- */
const StatCard = ({ title, icon, data }) => {
  if (!data) return null;

  return (
    <Card
      hoverable
      size="small"
      styles={{
        body: {
          background: "#7A1826",
          borderRadius: 10,
          color: "#fff",
          padding: 10,
        },
      }}
    >
      <Space direction="vertical" size={4} style={{ width: "100%" }}>
        {/* HEADER */}
        <Space
          align="center"
          style={{ justifyContent: "space-between", width: "100%" }}
        >
          <Space size={6} align="center">
            {icon}
            <span style={{ fontSize: 18, fontWeight: 700 }}>
              {title}
            </span>
          </Space>

          <Tag color="gold">{safeNum(data.total)}</Tag>
        </Space>

        {/* STATS (EXPLICIT, NO LOOP) */}
        <Row gutter={[6, 4]}>
          {"active" in data && (
            <Col span={8}>
              <Statistic
                title={statTitle("Active")}
                value={safeNum(data?.active)}
                valueStyle={statValue}
              />
            </Col>
          )}

          {"inactive" in data && (
            <Col span={8}>
              <Statistic
                title={statTitle("Inactive")}
                value={safeNum(data?.inactive)}
                valueStyle={statValue}
              />
            </Col>
          )}

          {"new" in data && (
            <Col span={8}>
              <Statistic
                title={statTitle("New")}
                value={safeNum(data?.new)}
                valueStyle={statValue}
              />
            </Col>
          )}

          {"recent" in data && (
            <Col span={8}>
              <Statistic
                title={statTitle("Recent")}
                value={safeNum(data?.recent)}
                valueStyle={statValue}
              />
            </Col>
          )}
        </Row>
      </Space>
    </Card>
  );
};

/* ---------- MAIN SECTION ---------- */
const OverviewSection = ({ overview }) => {
  if (!overview) return null;

  // const pieData = [
  //   { type: "Users", value: safeNum(overview.users?.total) },
  //   { type: "Astrologers", value: safeNum(overview.astrologers?.total) },
  //   { type: "Vendors", value: safeNum(overview.vendors?.total) },
  //   { type: "Products", value: safeNum(overview.products?.total) },
  // ];

  return (
    <Card
      bordered={false}
      styles={{
        header: { textAlign: "left" },
      }}
      title={
        <div style={{ width: "100%" }}>
          <Space align="start" size="middle">
            {/* MINI PIE */}
            {/* <Pie
              data={pieData}
              angleField="value"
              colorField="type"
              radius={1}
              innerRadius={0.7}
              width={70}
              height={70}
              legend={false}
              statistic={false}
            /> */}

            {/* TITLE */}
            <Space direction="vertical" size={0}>
              <span style={{ fontWeight: 600 }}>
                Dashboard Overview
              </span>
              <span style={{ fontSize: 12, color: "#8c8c8c" }}>
                Quick snapshot of platform activity
              </span>
            </Space>
          </Space>
        </div>
      }
    >
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <StatCard
            title="Users"
            icon={<UserOutlined />}
            data={overview?.users}
          />
        </Col>

        <Col span={6}>
          <StatCard
            title="Astrologers"
            icon={<StarOutlined />}
            data={overview?.astrologers}
          />
        </Col>

        <Col span={6}>
          <StatCard
            title="Vendors"
            icon={<ShopOutlined />}
            data={overview?.vendors}
          />
        </Col>

        <Col span={6}>
          <StatCard
            title="Products"
            icon={<AppstoreOutlined />}
            data={overview?.products}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default OverviewSection;
