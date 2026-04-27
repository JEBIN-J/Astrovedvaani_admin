/* eslint-disable react-hooks/exhaustive-deps */
import {
  Row,
  Col,
  Card,
  Cascader,
  Tabs,
  Avatar,
  Divider,
  Typography,
  Tooltip,
} from "antd";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import TabPane from "antd/es/tabs/TabPane";
const { SHOW_CHILD } = Cascader;

const { Title, Text } = Typography;

export default function ExpandPoojaBooking({ record, paymentConstants }) {
  return (
    <>
      <Tabs defaultActiveKey="1" type="card">
        {/* 1. Pooja Details */}
        <TabPane tab="Pooja Details" key="1">
          <Card
            title="Pooja Details"
            bordered={false}
            style={{ marginTop: 16 }}
          >
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Card size="small" bordered style={{ borderRadius: 8 }}>
                  <Text strong>Name</Text>
                  <br />
                  <Text>{record?.pooja?.name || "-"}</Text>
                </Card>
              </Col>

              <Col span={12}>
                <Card size="small" bordered style={{ borderRadius: 8 }}>
                  <Text strong>Order Id</Text>
                  <br />
                  <Text>{record?._id || "-"}</Text>
                </Card>
              </Col>
              <Col span={24}>
                <Card size="small" bordered style={{ borderRadius: 8 }}>
                  <Text strong>Scheduled At</Text>
                  <br />
                  <Text>
                    <p>
                      <strong>Scheduled At:</strong>{" "}
                      {moment(record?.scheduled_at).format(
                        "DD MMM YYYY, h:mm A",
                      )}
                    </p>
                  </Text>
                </Card>
              </Col>
            </Row>
          </Card>
        </TabPane>
        {/* 2. Customer Details */}
        <TabPane tab="Customer Details" key="2">
          <Card bordered style={{ borderRadius: 10 }}>
            <Row gutter={[16, 16]} align="middle">
              <Col span={4}>
                <Avatar
                  src={record?.user?.profilePicture}
                  size={80}
                  style={{ border: "2px solid #d9d9d9" }}
                />
              </Col>
              <Col span={20}>
                <Title level={4} style={{ marginBottom: 0 }}>
                  {record?.user?.name || "N/A"}
                </Title>
                <Text type="secondary">{record?.user?.email || "N/A"}</Text>
              </Col>
            </Row>

            <Divider />

            <Row gutter={[16, 16]}>
              <Col span={8}>
                <Card size="small" bordered style={{ borderRadius: 8 }}>
                  <Text strong>Date of Birth</Text>
                  <br />
                  <Text>{record?.user?.birthDate || "N/A"}</Text>
                </Card>
              </Col>

              <Col span={8}>
                <Card size="small" bordered style={{ borderRadius: 8 }}>
                  <Text strong>Time of Birth</Text>
                  <br />
                  <Text>{record?.user?.birthTime || "N/A"}</Text>
                </Card>
              </Col>

              <Col span={8}>
                <Card size="small" bordered style={{ borderRadius: 8 }}>
                  <Text strong>Place of Birth</Text>
                  <br />
                  <Text>{record?.user?.birthPlace || "N/A"}</Text>
                </Card>
              </Col>
            </Row>
          </Card>
        </TabPane>
        {/* 3. Payment Details */}
        <TabPane tab="Payment Details" key="3">
          <Card
            title="Payment Summary"
            bordered={false}
            style={{ marginTop: 16 }}
          >
            <Row>
              <Col span={12}>
                <p style={{ marginBottom: 8, color: "#444" }}>Product Price</p>
              </Col>
              <Col span={12} style={{ textAlign: "right" }}>
                ₹{record?.price_snapshot?.base_price || 0}
              </Col>

              <Col span={12}>
                <p style={{ marginBottom: 8, color: "#444" }}>
                  Tax Amount ({record?.price_snapshot?.gst_percent || 0}%)
                </p>
              </Col>
              <Col span={12} style={{ textAlign: "right" }}>
                +₹
                {record?.price_snapshot?.gst_percent || 0}%
              </Col>

              <Col span={12}>
                <p style={{ marginBottom: 8, color: "green" }}>
                  Discount Applied
                </p>
              </Col>
              <Col span={12} style={{ textAlign: "right", color: "green" }}>
                -{record?.price_snapshot?.discount || 0}%
              </Col>

              <Col span={12}>
                <p style={{ marginBottom: 8 }}>Payment Method</p>
              </Col>
              <Col span={12} style={{ textAlign: "right", color: "#4a3aff" }}>
                {record?.payment_method || "WALLET"}
              </Col>

              <Col span={12}>
                <p style={{ marginBottom: 8 }}>Payment Status</p>
              </Col>
              <Col span={12} style={{ textAlign: "right" }}>
                {Object.entries(paymentConstants?.STATUS || {}).find(
                  ([key, val]) => val === record?.payment_status,
                )?.[0] || "-"}
              </Col>
            </Row>

            <Divider />

            <Row>
              <Col span={12}>
                <h3 style={{ margin: 0 }}>Total Amount</h3>
              </Col>
              <Col span={12} style={{ textAlign: "right" }}>
                <h3 style={{ margin: 0 }}>
                  ₹
                  {record?.price_snapshot?.final_price?.toLocaleString(
                    "en-IN",
                  ) || 0}
                </h3>
              </Col>
            </Row>
          </Card>
        </TabPane>
        {/* 4. Shipping / Address Details */}
        {/* <TabPane tab="Shipping Address" key="4">
          <Card
            title="Shipping Address"
            bordered={false}
            style={{ marginTop: 16 }}
          >
            <Row gutter={[16, 8]}>
              <Col span={12}>
                <p>
                  <strong>Receiver Name:</strong>{" "}
                  {record?.user?.address?.name || "N/A"}
                </p>
              </Col>
              <Col span={12}>
                <p>
                  <strong>Phone:</strong>{" "}
                  {record?.user?.address?.phone || "N/A"}
                </p>
              </Col>
              <Col span={24}>
                <p>
                  <strong>Address:</strong>{" "}
                  {`${record?.user?.address?.line1 || ""}, ${
                    record?.user?.address?.line2 || ""
                  }`}
                </p>
              </Col>
              <Col span={24}>
                <p>
                  <strong>City/State/Pincode:</strong>{" "}
                  {`${record?.user?.address?.city || ""}, ${
                    record?.user?.address?.state || ""
                  }, ${record?.user?.address?.pincode || ""}`}
                </p>
              </Col>
              <Col span={12}>
                <p>
                  <strong>Country:</strong>{" "}
                  {record?.user?.address?.country || "N/A"}
                </p>
              </Col>
            </Row>
          </Card>
        </TabPane> */}
        {/* 5. Astrologer Details */}
        <TabPane tab="Astrologer Details" key="5">
          <Card
            title="Astrologer Details"
            bordered={false}
            style={{ marginTop: 16 }}
          >
            {record?.astrologer ? (
              <Card bordered style={{ borderRadius: 10 }}>
                {/* Top Section: Profile Picture + Name */}
                <Row gutter={[16, 16]} align="middle">
                  {/* <Col span={4}>
                        <Avatar
                          src={record?.astrologer?.profilePicture}
                          size={80}
                          style={{ border: "2px solid #d9d9d9" }}
                        />
                      </Col> */}
                  <Col span={20}>
                    <Title level={4} style={{ marginBottom: 0, marginTop: 0 }}>
                      {record?.astrologer?.display_name || "N/A"}
                    </Title>
                    <Text type="secondary">
                      {record?.astrologer?.mobileNumber || "N/A"}
                    </Text>
                  </Col>
                </Row>

                <Divider />

                {/* Key Details */}
                <Row gutter={[16, 16]}>
                  {/* Languages */}
                  <Col span={12}>
                    <Card size="small" bordered style={{ borderRadius: 8 }}>
                      <Text strong>Languages</Text>
                      <br />
                      <Text>
                        {record?.astrologer?.languages_spoken?.length
                          ? record.astrologer.languages_spoken
                              .map((lang) => lang.name)
                              .join(", ")
                          : "N/A"}
                      </Text>
                    </Card>
                  </Col>

                  {/* Specializations */}
                  <Col span={12}>
                    <Card size="small" bordered style={{ borderRadius: 8 }}>
                      <Text strong>Specializations</Text>
                      <br />
                      <Text>
                        {record?.astrologer?.specializations?.length
                          ? record.astrologer.specializations
                              .map((spec) => spec.name)
                              .join(", ")
                          : "N/A"}
                      </Text>
                    </Card>
                  </Col>

                  {/* Experience */}
                  <Col span={12}>
                    <Card size="small" bordered style={{ borderRadius: 8 }}>
                      <Text strong>Experience</Text>
                      <br />
                      <Text>
                        {record.astrologer.experience_years
                          ? `${record.astrologer.experience_years} years`
                          : "N/A"}
                      </Text>
                    </Card>
                  </Col>

                  {/* Status (Online / Busy / Premium) */}
                  <Col span={12}>
                    <Card size="small" bordered style={{ borderRadius: 8 }}>
                      <Text strong>Rating and Review</Text>
                      <br />
                      {record?.review ? (
                        <Tooltip
                          title={`${record?.review}${
                            record?.rating ? ` (${record?.rating})` : ""
                          }`}
                        >
                          <Text>
                            {`${record?.review?.slice(0, 20)}${
                              record?.review.length > 20 ? "..." : ""
                            }`}
                            {record?.rating ? ` (${record?.rating})` : ""}
                          </Text>
                        </Tooltip>
                      ) : (
                        <Text>N/A</Text>
                      )}
                    </Card>
                  </Col>
                </Row>
              </Card>
            ) : (
              <p>No astrologer assigned.</p>
            )}
          </Card>
        </TabPane>

        {/* 6. Admin Feedback / Notes */}
        <TabPane tab="Admin Feedback" key="6">
          <Card
            title="Additional Info"
            bordered={false}
            style={{ marginTop: 16 }}
          >
            <Row gutter={[16, 8]}>
              <Col span={24}>
                <p>
                  <strong>Special Notes:</strong> {record?.special_notes || "-"}
                </p>
              </Col>
              <Col span={24}>
                <p>
                  <strong>Admin Remarks:</strong> {record?.admin_remarks || "-"}
                </p>
              </Col>
            </Row>
          </Card>
        </TabPane>
      </Tabs>
    </>
  );
}
