import { Tabs, Card, Descriptions, Tag, Avatar, Row, Col, Tooltip } from "antd";
import dayjs from "dayjs";
import SessionChatHistory from "../../common/sessionChatHistory"; // adjust path if needed
const { TabPane } = Tabs;

function SessionHistoryTabs({ data, constants }) {
  return (
    <Tabs defaultActiveKey="1" tabPosition="top" type="card">
      {/* Session Summary */}
      <TabPane tab="Session Summary" key="1" >
        <Card bordered={false}>
          <Descriptions
            title="Session Details"
            bordered
            column={2}
            size="small"
          >
            <Descriptions.Item label="Mode">
              {Object.entries(constants?.serviceType || {}).find(
                ([key, val]) => val === data?.mode
              )?.[0] || "-"}
            </Descriptions.Item>
            <Descriptions.Item label="Start Time">
              {dayjs(data?.start_time).format("DD MMM YYYY, hh:mm A")}
            </Descriptions.Item>
            <Descriptions.Item label="End Time">
              {dayjs(data?.end_time).format("DD MMM YYYY, hh:mm A")}
            </Descriptions.Item>
            <Descriptions.Item label="Duration">
              {data?.duration_minutes} mins
            </Descriptions.Item>
            <Descriptions.Item label="Rate/Min">
              ₹{data?.rate_per_minute}
            </Descriptions.Item>
            <Descriptions.Item label="Total Amount">
              ₹{data?.total_amount}
            </Descriptions.Item>
            <Descriptions.Item label="Free Session">
              <Tag color={data?.is_free ? "green" : "red"}>
                {data?.is_free ? "Yes" : "No"}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Payment Status">
              {Object.entries(constants?.paymentStatus || {}).find(
                ([key, val]) => val === data?.payment_status
              )?.[0] || "-"}
            </Descriptions.Item>
            <Descriptions.Item label="Rating">
              {data?.rating ? `${data?.rating} / 5` : "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Review">
              <Tooltip title={data?.review}>
                {data?.review
                  ? `${data?.review?.slice(0, 20)}${
                      data?.review?.length > 20 ? "..." : ""
                    }`
                  : "N/A"}
              </Tooltip>
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </TabPane>

      <TabPane tab="User & Astrologer Info" key="2">
        <Card bordered={false}>
          <Descriptions title="User Info" column={2} bordered size="small">
            <Descriptions.Item label="Name">
              {data?.user?.name || "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Mobile">
              {data?.user?.mobileNumber || "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Birth Date">
              {data?.user?.birthDate
                ? dayjs(data.user.birthDate).format("DD MMM YYYY")
                : "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Birth Place">
              {data?.user?.birthPlace || "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Profile Picture">
              <Avatar src={data?.user?.profilePicture} />
            </Descriptions.Item>
          </Descriptions>

          <Descriptions
            title="Astrologer Info"
            column={2}
            bordered
            size="small"
            style={{ marginTop: "20px" }}
          >
            <Descriptions.Item label="Name">
              {data?.astrologer?.display_name || "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Experience">
              {data?.astrologer?.experience_years || 0} years
            </Descriptions.Item>
            <Descriptions.Item label="Online">
              <Tag color={data?.astrologer?.is_online ? "green" : "red"}>
                {data?.astrologer?.is_online ? "Yes" : "No"}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Languages">
              {data?.astrologer?.languages_spoken?.join(", ") || "N/A"}
            </Descriptions.Item>
            <Descriptions.Item label="Specializations">
              {data?.astrologer?.specializations?.join(", ") || "N/A"}
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </TabPane>

      <TabPane tab="Commission / Share Details" key="3">
        <Card bordered={false}>
          <Row gutter={16}>
            {/* User Section */}
            <Col span={8}>
              <Card
                title={
                  <span style={{ color: "#1890ff", fontWeight: 600 }}>
                    User
                  </span>
                }
                bordered={false}
                style={{ backgroundColor: "#e6f7ff" }}
              >
                <p>
                  <strong>Expected Debit:</strong>{" "}
                  <span style={{ fontWeight: 600 }}>
                    ₹{data?.expected_user_debit ?? "N/A"}
                  </span>
                </p>
                <p>
                  <strong>Actual Debit:</strong>{" "}
                  <span style={{ fontWeight: 600 }}>
                    {data?.actual_user_debit !== null
                      ? `₹${data.actual_user_debit}`
                      : "N/A"}
                  </span>
                </p>
              </Card>
            </Col>

            {/* Astrologer Section */}
            <Col span={8}>
              <Card
                title={
                  <span style={{ color: "#fa8c16", fontWeight: 600 }}>
                    Astrologer
                  </span>
                }
                bordered={false}
                style={{ backgroundColor: " #fff7e6" }}
              >
                <p>
                  <strong>Expected Credit:</strong>{" "}
                  <span style={{ fontWeight: 600 }}>
                    ₹{data?.expected_astrologer_credit ?? "N/A"}
                  </span>
                </p>
                <p>
                  <strong>Actual Credit:</strong>{" "}
                  <span style={{ fontWeight: 600 }}>
                    {data?.actual_astrologer_credit !== null
                      ? `₹${data.actual_astrologer_credit}`
                      : "N/A"}
                  </span>
                </p>
              </Card>
            </Col>

            {/* Admin Section */}
            <Col span={8}>
              <Card
                title={
                  <span style={{ color: "#52c41a", fontWeight: 600 }}>
                    Admin
                  </span>
                }
                bordered={false}
                style={{ backgroundColor: "#f6ffed" }}
              >
                <p>
                  <strong>Expected Earning:</strong>{" "}
                  <span style={{ fontWeight: 600 }}>
                    ₹{data?.expected_admin_earning ?? "N/A"}
                  </span>
                </p>
                <p>
                  <strong>Actual Earning:</strong>{" "}
                  <span style={{ fontWeight: 600 }}>
                    {data?.actual_admin_earning !== null
                      ? `₹${data.actual_admin_earning}`
                      : "N/A"}
                  </span>
                </p>
              </Card>
            </Col>
          </Row>
        </Card>
      </TabPane>

      {/* Chat History – only for chat mode (400) */}
      {data?.mode === 400 && (
        <TabPane tab="Chat History" key="4">
          <SessionChatHistory sessionId={data?._id} />
        </TabPane>
      )}
    </Tabs>
  );
}

export default SessionHistoryTabs;