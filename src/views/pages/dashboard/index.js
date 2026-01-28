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
        <WalletSection wallet={dashboardData?.wallet} />
        <WalletLineChart wallet={dashboardData?.wallet} />
        <RecentUsersSection recentUsers={dashboardData?.recentUsers} />
        <RecentOrdersSection orders={dashboardData?.recentOrders} />
      </div>
    </Spin>
  );
};

export default Dashboard;
