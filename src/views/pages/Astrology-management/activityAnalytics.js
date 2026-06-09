import React, { useEffect, useState } from "react";
import { Row, Col, Card, Statistic ,message} from "antd";
import servicesActivity from "../../../services/astrologer";


export default function ActivityAnalytics({ astrologerId }) {
    const [activityData, setActivityData] = useState({});
    const [loading, setLoading] = useState(false);
    const [qData, setQData] = useState({
        astrologerId: astrologerId || null,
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
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Today's Activity"
                            value={getFormatted(activityData?.today)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Weekly Activity"
                            value={getFormatted(activityData?.week)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Monthly Activity"
                            value={getFormatted(activityData?.month)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Overall Activity"
                            value={getFormatted(activityData?.overall)}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Usage Analytics */}
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Total Logins"
                            value={getValue(analytics?.total_logins)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Active Days"
                            value={getValue(analytics?.total_active_days)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Active Weeks"
                            value={getValue(analytics?.total_active_weeks)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Active Months"
                            value={getValue(analytics?.total_active_months)}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Average Activity */}
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Avg Daily Activity"
                            value={getFormatted(analytics?.average_daily_activity)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Avg Weekly Activity"
                            value={getFormatted(analytics?.average_weekly_activity)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Avg Monthly Activity"
                            value={getFormatted(analytics?.average_monthly_activity)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Avg Session Duration"
                            value={getFormatted(analytics?.average_session_duration)}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Additional Analytics */}
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Active Years"
                            value={getValue(analytics?.total_active_years)}
                        />
                    </Card>
                </Col>

                <Col xs={24} sm={12} md={6}>
                    <Card size="small">
                        <Statistic
                            title="Yearly Activity"
                            value={getFormatted(activityData?.year)}
                        />
                    </Card>
                </Col>
            </Row>
        </>
    );
}