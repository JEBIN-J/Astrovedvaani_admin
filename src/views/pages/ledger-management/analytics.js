import React, { useEffect, useState } from "react";
import {
  Card,
  Col,
  Row,
  Table,
  Statistic,
  Divider,
  message,
  Typography,
} from "antd";
import {
  UserOutlined,
  BankOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import servicesLedger from "../../../services/ledger";

const { Title } = Typography;

const Analytics = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);

  const sessionColumns = [
    { title: "Type", dataIndex: "type" },
    { title: "Count", dataIndex: "count" },
    { title: "Duration", dataIndex: "duration" },
    {
      title: "Amount",
      dataIndex: "amount",
      render: (value) => `₹ ${Number(value || 0).toLocaleString("en-IN")}`,
    },
    {
      title: "Astro Share",
      dataIndex: "astroShare",
      render: (value) => `₹ ${Number(value || 0).toLocaleString("en-IN")}`,
    },
  ];

  const poojaColumns = [
    { title: "Status", dataIndex: "status" },
    { title: "Count", dataIndex: "count" },
    {
      title: "Amount",
      dataIndex: "amount",
      render: (value) => `₹ ${Number(value || 0).toLocaleString("en-IN")}`,
    },
    {
      title: "Astro Share",
      dataIndex: "astroShare",
      render: (value) => `₹ ${Number(value || 0).toLocaleString("en-IN")}`,
    },
  ];

  const getAnalytics = async () => {
    setLoading(true);
    try {
      const res = await servicesLedger.getAnalytics();
      if (res?.data) {
        setData(res.data);
      } else {
        message.warning("No analytics data available");
        setData({});
      }
    } catch (err) {
      console.error("Analytics fetch error:", err);
      message.error(
        err?.response?.data?.message || "Failed to fetch analytics data"
      );
      setData({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAnalytics();
  }, []);

  const sessionData = Object.entries(data?.sessions?.counts || {}).map(
    ([type, val]) => ({
      key: type,
      type,
      ...val,
    })
  );

  const poojaData = Object.entries(data?.poojas?.counts || {}).map(
    ([status, val]) => ({
      key: status,
      status,
      ...val,
    })
  );

  return (
    <div
      style={{
        height: "80vh", // full page height
        overflowY: "auto", // enable vertical scroll
        padding: "16px", // some spacing inside
      }}
    >
      {/* Main Title */}
      <Title
        level={2}
        style={{ fontWeight: "bold", marginBottom: 20, color: "#1890ff" }}
      >
        Analytics
      </Title>

      {/* Top Stats */}
      <Row gutter={[16, 16]}>
        <Col span={8}>
          <Card style={{ backgroundColor: "#e6f7ff" }}>
            <Statistic
              title={<b>Total Earnings (Combined)</b>}
              value={data?.totalEarnings?.combined || 0}
              precision={2}
              prefix={
                <span>
                  <UserOutlined
                    style={{ color: "#52c41a", marginRight: "10px" }}
                  />
                  ₹
                </span>
              }
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card style={{ backgroundColor: "#f6ffed" }}>
            <Statistic
              title={<b>Astro Share</b>}
              value={data?.totalEarnings?.totalAstroShare || 0}
              precision={2}
              prefix={
                <span>
                  <UserOutlined
                    style={{ color: "#52c41a", marginRight: "10px" }}
                  />
                  ₹
                </span>
              }
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card style={{ backgroundColor: "#fff7e6" }}>
            <Statistic
              title={<b>Admin Commission</b>}
              value={data?.totalEarnings?.totalAdminCommission || 0}
              precision={2}
              prefix={
                <span>
                  <BankOutlined
                    style={{ color: "#fa8c16", marginRight: "10px" }}
                  />
                  ₹
                </span>
              }
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
      </Row>

      <Divider
        orientation="left"
        style={{ fontWeight: "bold", color: "#722ed1" }}
      >
        Session Details
      </Divider>
      <Table
        columns={sessionColumns}
        dataSource={sessionData}
        pagination={false}
        bordered
        loading={loading}
        locale={{ emptyText: "No session data available" }}
      />

      <Divider
        orientation="left"
        style={{ fontWeight: "bold", color: "#722ed1" }}
      >
        Pooja Details
      </Divider>
      <Table
        columns={poojaColumns}
        dataSource={poojaData}
        pagination={false}
        bordered
        loading={loading}
        locale={{ emptyText: "No pooja data available" }}
      />

      <Divider
        orientation="left"
        style={{ fontWeight: "bold", color: "#722ed1" }}
      >
        Products Earnings
      </Divider>
      <Row gutter={16}>
        <Col span={6}>
          <Card style={{ backgroundColor: "#e6f7ff" }}>
            <Statistic
              title={<b>Total</b>}
              value={data?.products?.earnings?.total || 0}
              precision={2}
              prefix={
                <span>
                  <ShoppingCartOutlined
                    style={{ color: "#1890ff", marginRight: "10px" }}
                  />
                  ₹
                </span>
              }
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ backgroundColor: "#fff7e6" }}>
            <Statistic
              title={<b>Admin Commission</b>}
              value={data?.products?.earnings?.adminCommission || 0}
              precision={2}
              prefix="₹"
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ backgroundColor: "#f6ffed" }}>
            <Statistic
              title={<b>Settled</b>}
              value={data?.products?.earnings?.settled || 0}
              precision={2}
              prefix="₹"
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card style={{ backgroundColor: "#fff1f0" }}>
            <Statistic
              title={<b>Unsettled</b>}
              value={data?.products?.earnings?.unsettled || 0}
              precision={2}
              prefix="₹"
              valueStyle={{
                whiteSpace: "nowrap", // prevent wrapping
                fontSize: "20px", // consistent size
              }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Analytics;
