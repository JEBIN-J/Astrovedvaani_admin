import {
  Row,
  Col,
  Card,
  Statistic,
  Space,
  Avatar,
  Tag,
  List,
  Tabs,
  Image,
} from "antd";

/* ---------- SAFE ---------- */
const safeNum = (v) => (typeof v === "number" ? v : 0);

/* ---------- SUMMARY CARD ---------- */
const SummaryCard = ({ title, count, amount, color }) => (
  <Card
    styles={{
      body: {
        background: "#1C3A70",
        borderRadius: 12,
        padding: 14,
        color: "#fff",
        height: "100%",
      },
    }}
  >
    <Space direction="vertical" size={6}>
      <strong>{title}</strong>

      <Statistic
        title={<span style={{ color: "#ffd6d9" }}>Orders</span>}
        value={safeNum(count)}
        valueStyle={{ color: "#fff", fontWeight: 700 }}
      />

      <Statistic
        title={<span style={{ color: "#ffd6d9" }}>Total Amount</span>}
        value={safeNum(amount)}
        prefix="₹"
        valueStyle={{ color: "#fff", fontWeight: 700 }}
      />
    </Space>
  </Card>
);

/* ---------- ORDER LIST ---------- */
const OrderList = ({ orders, status }) => (
  <List
    dataSource={orders || []}
    style={{ maxHeight: 360, overflowY: "auto" }}
    renderItem={(item) => (
      <List.Item>
        <List.Item.Meta
          avatar={
            <Avatar
              src={item?.userProfilePic || undefined}
              size={40}
            >
              {!item?.userProfilePic && item?.user?.[0]}
            </Avatar>
          }
          title={
            <Space>
              <span>{item?.user}</span>
              <Tag color={status === "Pending" ? "orange" : "green"}>
                {status}
              </Tag>
            </Space>
          }
          description={
            <Space size="large">
              <span style={{ fontSize: 12, color: "#8c8c8c" }}>
                {item.date}
              </span>
              <strong>₹ {safeNum(item?.totalPayable)}</strong>
            </Space>
          }
        />

        {item?.productImage && (
          <Image
            // shape="square"
            style={{objectFit:"contain"}}
            width={50}
            height={50}
            src={item?.productImage}
          />
        )}
      </List.Item>
    )}
  />
);

/* ---------- MAIN SECTION ---------- */
const RecentOrdersSection = ({ orders }) => {
  if (!orders) return null;

  const { pending, completed } = orders;

  return (
    <Card title="Recent Orders" style={{ marginTop: 24 }}>
      {/* SUMMARY */}
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <SummaryCard
            title="Pending Orders"
            count={pending?.count}
            amount={pending?.totalAmount}
          />
        </Col>

        <Col span={12}>
          <SummaryCard
            title="Completed Orders"
            count={completed?.count}
            amount={completed?.totalAmount}
          />
        </Col>
      </Row>

      {/* TABS FOR ORDERS */}
      <Tabs
        style={{ marginTop: 16 }}
        items={[
          {
            key: "pending",
            label: `Pending (${safeNum(pending?.count)})`,
            children: (
              <OrderList
                orders={pending?.orders}
                status="Pending"
              />
            ),
          },
          {
            key: "completed",
            label: `Completed (${safeNum(completed?.count)})`,
            children: (
              <OrderList
                orders={completed?.orders}
                status="Completed"
              />
            ),
          },
        ]}
      />
    </Card>
  );
};

export default RecentOrdersSection;
