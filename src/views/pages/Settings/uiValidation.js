import {
  Button,
  Form,
  Row,
  Col,
  Spin,
  Card,
  message,
  Input,
  Switch,
  Space,
} from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import servicesUiValidation from "../../../services/uiValidation";
import { useNavigate } from "react-router-dom";
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";

export default function UiValidation() {
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [ajxRequesting, setAjxRequesting] = useState(false);

  const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

  function list() {
    setLoading(true);
    servicesUiValidation
      .listUiValidation()
      .then((res) => setData(res?.data || {}))
      .catch((e) => {
        message.error(e?.message||"");
      })
      .finally(() => setLoading(false));
  }

  // ✅ Save handler
  const save = () => {
    setAjxRequesting(true);
    const service = data?._id
      ? servicesUiValidation.updateUiValidation(data._id, data)
      : servicesUiValidation.addUiValidation(data);

    service
      .then((res) => {
        AntdMsg(res.message);
        list();
      })
      .catch((err) => AntdMsg(err.message, "error"))
      .finally(() => setAjxRequesting(false));
  };

  useEffect(() => {
    list();
  }, []);

  return (
    <Card
      bordered={false}
      size="small"
      title={
        <Space>
          <Button
            type="dashed"
            danger
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
          Ui Validation Settings
        </Space>
      }
      extra={
        <Space>
          <Button onClick={() => list()}>Reset</Button>
          <Button type="primary" loading={ajxRequesting} onClick={save}>
            Save
          </Button>
        </Space>
      }
    >
      <Spin spinning={loading}>
        <Form layout="vertical">
          <Row gutter={20} style={{ marginTop: 20, marginLeft: 5 }}>
            <Row gutter={20}>
              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Chat Allow">
                  <Switch
                    checked={data?.ischatAllow}
                    onChange={(checked) =>
                      handleChange({ ischatAllow: checked })
                    }
                  />
                </Form.Item>
              </Col>

              {/* <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Voice Call Allow">
                  <Switch
                    checked={data?.isVoiceCallAllow}
                    onChange={(checked) =>
                      handleChange({ isVoiceCallAllow: checked })
                    }
                  />
                </Form.Item>
              </Col> */}

              {/* <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Video Call Allow">
                  <Switch
                    checked={data?.isVideoCallAllow}
                    onChange={(checked) =>
                      handleChange({ isVideoCallAllow: checked })
                    }
                  />
                </Form.Item>
              </Col> */}

              {/* <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Live Stream Allow">
                  <Switch
                    checked={data?.isLiveStreamAllow}
                    onChange={(checked) =>
                      handleChange({ isLiveStreamAllow: checked })
                    }
                  />
                </Form.Item>
              </Col> */}

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Auto Logout Enable">
                  <Switch
                    checked={data?.isAutoLogOutEnable}
                    onChange={(checked) =>
                      handleChange({ isAutoLogOutEnable: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Horoscope">
                  <Switch
                    checked={data?.isHoroscope}
                    onChange={(checked) =>
                      handleChange({ isHoroscope: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Panchang">
                  <Switch
                    checked={data?.isPanchang}
                    onChange={(checked) =>
                      handleChange({ isPanchang: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="AI Astrologer">
                  <Switch
                    checked={data?.isAiAstrologer}
                    onChange={(checked) =>
                      handleChange({ isAiAstrologer: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Pooja">
                  <Switch
                    checked={data?.isPooja}
                    onChange={(checked) => handleChange({ isPooja: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Remedies">
                  <Switch
                    checked={data?.isRemedies}
                    onChange={(checked) =>
                      handleChange({ isRemedies: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Numerology">
                  <Switch
                    checked={data?.isNumerology}
                    onChange={(checked) =>
                      handleChange({ isNumerology: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Matchmaking">
                  <Switch
                    checked={data?.isMatchmaking}
                    onChange={(checked) =>
                      handleChange({ isMatchmaking: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Reports">
                  <Switch
                    checked={data?.isReport}
                    onChange={(checked) => handleChange({ isReport: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Charts">
                  <Switch
                    checked={data?.isCharts}
                    onChange={(checked) => handleChange({ isCharts: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Mantra">
                  <Switch
                    checked={data?.isMantra}
                    onChange={(checked) => handleChange({ isMantra: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Yoga">
                  <Switch
                    checked={data?.isYoga}
                    onChange={(checked) => handleChange({ isYoga: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Chant">
                  <Switch
                    checked={data?.isChant}
                    onChange={(checked) => handleChange({ isChant: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Tarot">
                  <Switch
                    checked={data?.isTarot}
                    onChange={(checked) => handleChange({ isTarot: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Palmistry">
                  <Switch
                    checked={data?.isPalmistry}
                    onChange={(checked) =>
                      handleChange({ isPalmistry: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Kundli">
                  <Switch
                    checked={data?.isKundli}
                    onChange={(checked) => handleChange({ isKundli: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Good & Bad Days">
                  <Switch
                    checked={data?.isGoodBadDays}
                    onChange={(checked) =>
                      handleChange({ isGoodBadDays: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Astro Feed">
                  <Switch
                    checked={data?.isAstroFeed}
                    onChange={(checked) =>
                      handleChange({ isAstroFeed: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Testimonials">
                  <Switch
                    checked={data?.isTestimonials}
                    onChange={(checked) =>
                      handleChange({ isTestimonials: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Astro Chat">
                  <Switch
                    checked={data?.isAstroChat}
                    onChange={(checked) =>
                      handleChange({ isAstroChat: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Store">
                  <Switch
                    checked={data?.isStore}
                    onChange={(checked) => handleChange({ isStore: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Game">
                  <Switch
                    checked={data?.isGame}
                    onChange={(checked) => handleChange({ isGame: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Profile">
                  <Switch
                    checked={data?.isProfile}
                    onChange={(checked) => handleChange({ isProfile: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Orders">
                  <Switch
                    checked={data?.isOrder}
                    onChange={(checked) => handleChange({ isOrder: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Chat History">
                  <Switch
                    checked={data?.isChatHistory}
                    onChange={(checked) =>
                      handleChange({ isChatHistory: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="My Chat List">
                  <Switch
                    checked={data?.isMyChatList}
                    onChange={(checked) =>
                      handleChange({ isMyChatList: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Contact Us">
                  <Switch
                    checked={data?.isContactUs}
                    onChange={(checked) =>
                      handleChange({ isContactUs: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Settings">
                  <Switch
                    checked={data?.isSetting}
                    onChange={(checked) => handleChange({ isSetting: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Live Streaming">
                  <Switch
                    checked={data?.isLiveStreamAllow}
                    onChange={(checked) => handleChange({ isLiveStreamAllow: checked })}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Terms & Conditions">
                  <Switch
                    checked={data?.isTermAndCondition}
                    onChange={(checked) =>
                      handleChange({ isTermAndCondition: checked })
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8} lg={6} xl={4}>
                <Form.Item label="Privacy & Refund">
                  <Switch
                    checked={data?.isPrivacyAndRefund}
                    onChange={(checked) =>
                      handleChange({ isPrivacyAndRefund: checked })
                    }
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="Max Device Login">
                  <Input
                    type="number"
                    value={data?.maxDeviceThreshold}
                    onChange={(e) =>
                      handleChange({
                        maxDeviceThreshold: Number(
                          util.handleInteger(e.target.value)
                        ),
                      })
                    }
                    placeholder="Enter max devices (e.g., 20)"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Row>
        </Form>
      </Spin>
    </Card>
  );
}
