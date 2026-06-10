import {
    Row,
    Col,
    Card,
    Statistic,
    Typography,
    message,
    Spin
} from "antd";
import {
    ThunderboltOutlined,
    LoginOutlined,
    CalendarOutlined,
    BarChartOutlined,
    ClockCircleOutlined,
} from "@ant-design/icons";
import servicesActivity from "../../../services/astrologer";
import { useEffect, useState } from "react";

const cardStyle = {
    borderRadius: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    height: "100%",
    fontSize: "12px"
};
export default function ActivityAnalytics({ astrologerId }) {
    const [activityData, setActivityData] = useState({});
    const [loading, setLoading] = useState(false);
    const [qData, setQData] = useState({
        astrologerId: astrologerId || "",
    });


    const getFormatted = (obj) => {
        return obj?.formatted || "0 min";
    };

    const getValue = (value) => {
        return value ?? 0;
    };

    function list() {
        setLoading(true);
        servicesActivity
            .listAstrologerActivity(qData)
            .then((res) => {
                setActivityData(res?.data);
            })
            .catch(() => {
                message.error("Failed to fetch data");
            })
            .finally(() => setLoading(false));
    }





    useEffect(() => {
        list();
    }, [astrologerId]);


    const analytics = activityData?.analytics || {};

    return (
        <>
            {/* Activity Summary */}
            <Spin spinning={loading} tip="Loading Activity...">
            <Card>

                <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={6}>
                        <Card
                            style={{ ...cardStyle, borderTop: "4px solid #1677ff" }}
                        >
                            <Statistic
                                title={
                                    <>
                                        <ThunderboltOutlined /> Today's Activity
                                    </>
                                }

                                value={getFormatted(activityData?.today)}
                                    valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #52c41a" }}
                        >
                            <Statistic
                                title={
                                    <>
                                        <CalendarOutlined /> Weekly Activity
                                    </>
                                }
                                value={getFormatted(activityData?.week)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #faad14" }}
                        >
                            <Statistic
                                title={
                                    <>
                                        <BarChartOutlined /> Monthly Activity
                                    </>
                                }
                                value={getFormatted(activityData?.month)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #722ed1" }}
                        >
                            <Statistic
                                title={
                                    <>
                                        <ThunderboltOutlined /> Overall Activity
                                    </>
                                }
                                value={getFormatted(activityData?.overall)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>
                </Row>

                {/* Usage Analytics */}
                <Typography.Title level={5} style={{ marginTop: 24 }}>
                    Usage Analytics
                </Typography.Title>

                <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={6}>
                        <Card
                            size="small"
                            
                            style={{ ...cardStyle, borderTop: "4px solid #13c2c2" }}
                        >
                            <Statistic
                                title={
                                    <>
                                        <LoginOutlined /> Total Logins
                                    </>
                                }
                                value={getValue(analytics?.total_logins)}
                                valueStyle={{ fontSize: "16px", fontWeight: 500 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #52c41a" }}
                        >
                            <Statistic
                                title="Active Days"
                                value={getValue(analytics?.total_active_days)}
                                valueStyle={{ fontSize: "16px", fontWeight: 500 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #fa8c16" }}
                        >
                            <Statistic
                                title="Active Weeks"
                                value={getValue(analytics?.total_active_weeks)}
                                valueStyle={{ fontSize: "16px", fontWeight: 500 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #eb2f96" }}
                        >
                            <Statistic
                                title="Active Months"
                                value={getValue(analytics?.total_active_months)}
                                valueStyle={{ fontSize: "16px", fontWeight: 500 }}
                            />
                        </Card>
                    </Col>
                </Row>

                {/* Average Activity */}
                <Typography.Title level={5} style={{ marginTop: 24 }}>
                    Average Activity
                </Typography.Title>

                <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #1677ff" }}
                        >
                            <Statistic
                                title="Avg Daily Activity"
                                value={getFormatted(analytics?.average_daily_activity)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #52c41a" }}
                        >
                            <Statistic
                                title="Avg Weekly Activity"
                                value={getFormatted(analytics?.average_weekly_activity)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #faad14" }}
                        >
                            <Statistic
                                title="Avg Monthly Activity"
                                value={getFormatted(analytics?.average_monthly_activity)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #722ed1" }}
                        >
                            <Statistic
                                title={
                                    <>
                                        <ClockCircleOutlined /> Avg Session Duration
                                    </>
                                }
                                value={getFormatted(analytics?.average_session_duration)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>
                </Row>

                {/* Additional Analytics */}
                <Typography.Title level={5} style={{ marginTop: 24 }}>
                    Additional Analytics
                </Typography.Title>

                <Row gutter={[16, 16]}>
                    <Col xs={24} sm={12} md={6}>
                        <Card
                            
                            style={{ ...cardStyle, borderTop: "4px solid #13c2c2" }}
                        >
                            <Statistic
                                title="Active Years"
                                value={getValue(analytics?.total_active_years)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>

                    <Col xs={24} sm={12} md={6}>
                        <Card
                            style={{ ...cardStyle, borderTop: "4px solid #eb2f96" }}
                        >
                            <Statistic
                                title="Yearly Activity"
                                value={getFormatted(activityData?.year)}
                                valueStyle={{ fontSize: "20px", fontWeight: 600 }}
                            />
                        </Card>
                    </Col>
                </Row>

            </Card>
            </Spin>
        </>
    );
}