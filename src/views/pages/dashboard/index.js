import { useEffect, useState } from "react";
import { Spin } from "antd";

import OverviewSection from "./OverviewSection";
import servicesDashboard from "../../../services/dashboard.js";
import CommunicationSection from "./CommunicationSection";
import EarningSection from "./EarningSection";
import WalletSection from "./WalletSection";
import RecentUsersSection from "./RecentUsersSection";
import RecentOrdersSection from "./RecentOrdersSection";
import WalletLineChart from "./WalletLineChart";
import GstSection from "./GstSection.js";
import BalanceSection from "./Balance.js";
import RechargeCardBonusSection from "./RechargeBonusCard.js";
import PromotionRevenueSection from "./PromotionRevenueSection.js";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDashboardData();
  }, []);

  const getDashboardData = () => {
    setLoading(true);
    servicesDashboard
      .listdashboard()
      .then((res) => {
        setDashboardData(res?.data);
      })
      .catch((err) => {
        console.error("Error fetching overview data:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Spin spinning={loading} tip="">
      <div
        style={{
          height: "calc(100vh - 64px)",
          overflowY: "auto",
          padding: 0,
        }}
      >
        <OverviewSection overview={dashboardData?.overview} />
        <CommunicationSection
          communication={dashboardData?.communication?.communication}
        />
        <EarningSection earning={dashboardData?.earnings} />
        <BalanceSection wallet={dashboardData?.wallet?.balances} currentBalance={dashboardData?.wallet?.currentBalance} />
        <WalletSection wallet={dashboardData?.wallet?.recharge} />
        <GstSection wallet={dashboardData?.wallet?.gst} />
        <WalletLineChart wallet={dashboardData?.wallet?.recharge} />
        <RechargeCardBonusSection rechargeCardBonusSummary={dashboardData?.rechargeCardBonusSummary}/>
        <PromotionRevenueSection promotionRevenue={dashboardData?.promotionRevenue}/>
        <RecentUsersSection recentUsers={dashboardData?.recentUsers} />
        <RecentOrdersSection orders={dashboardData?.recentOrders} />
       </div>
    </Spin>

  );
};

export default Dashboard;
