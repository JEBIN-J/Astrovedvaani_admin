/* eslint-disable react-hooks/exhaustive-deps */
import { Button, message, Col, Input, Row, Spin, Form, Card, Typography, Layout } from "antd";
import React, { useState } from "react";
import service from "../../services/auth";
import { LoadingOutlined, LockOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;
const { Content } = Layout;

export default function ChangePassword() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const handleChange = (v, k) => setData({ ...data, [k]: v });

  function save() {
    setLoading(true);
    service
      .updatepassword(data)
      .then((res) => {
        message.success(res.message);
        setData({});
        form.resetFields();
      })
      .catch((err) => message.error(err.message || "Error updating password"))
      .finally(() => setLoading(false));
  }

  return (
    <Layout>
      <Content>
        <Row justify="center" align="middle">
          <Col xs={24} sm={22} md={20} lg={16} xl={14}>
            <Card>
              <Row justify="center" gutter={[16, 16]}>
                {/* Left Image Section */}
                <Col xs={24} md={12}>
                  <img src="/security.png" alt="Security" width="100%" />
                </Col>

                {/* Right Form Section */}
                <Col xs={24} md={12}>
                  <Card>
                    <Row justify="center">
                      <Col span={24} style={{ textAlign: "center" }}>
                        <img src="/logo.png" width="100" alt="Logo" />
                        <Title level={3}>Change Password</Title>
                        <Text>Update your password to protect your account.</Text>
                      </Col>
                    </Row>

                    <Spin spinning={loading} indicator={<LoadingOutlined />}>
                      <Form layout="vertical" form={form} onFinish={save}>
                        <Form.Item
                          label="Current Password"
                          name="currentPassword"
                          rules={[{ required: true, message: "Enter current password" }]}
                        >
                          <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Enter current password"
                            onChange={(e) => handleChange(e.target.value, "currentPassword")}
                          />
                        </Form.Item>

                        <Form.Item
                          label="New Password"
                          name="newPassword"
                          rules={[
                            { required: true, message: "Enter new password" },
                            // { min: 6, message: "Minimum 6 characters" },
                          ]}
                        >
                          <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Enter new password"
                            onChange={(e) => handleChange(e.target.value, "newPassword")}
                          />
                        </Form.Item>

                        <Form.Item
                          label="Confirm Password"
                          name="confirmNewPassword"
                          dependencies={["newPassword"]}
                          rules={[
                            { required: true, message: "Confirm password" },
                            ({ getFieldValue }) => ({
                              validator(_, value) {
                                if (!value || getFieldValue("newPassword") === value) {
                                  return Promise.resolve();
                                }
                                return Promise.reject("Passwords do not match!");
                              },
                            }),
                          ]}
                        >
                          <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Confirm new password"
                            onChange={(e) => handleChange(e.target.value, "confirmNewPassword")}
                          />
                        </Form.Item>

                        <Form.Item>
                          <Button
                            type="primary"
                            htmlType="submit"
                            block
                            disabled={
                              !data?.currentPassword ||
                              !data?.newPassword ||
                              !data?.confirmNewPassword
                            }
                          >
                            Update Password
                          </Button>
                        </Form.Item>
                      </Form>
                    </Spin>
                  </Card>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Content>
    </Layout>
  );
}
