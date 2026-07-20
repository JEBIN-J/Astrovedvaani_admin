import { useState } from "react";
import { Tabs } from "antd";
import util from "../../../utils/util";
import AstrologerSessionHistory from "./astrologerSession-history/sessionHistory";
import AstrologerPoojaBookingHistory from "./astroPoojaBookingHistory/astrologerPoojaBooking-history";
import AstroLedger from "./astroLedger";
import AstroWithDrawRequest from "./astroWithDrawRequest";
import SalarySlip from "./salarySlip";
import ActivityAnalytics from "./activityAnalytics";

const { TabPane } = Tabs;

export default function AstrologerDetail({ data }) {
  const [UserConstants, setUserConstants] = useState({
    gender: util.constants()?.USER?.GENDER || null,
  });
  console.log("check", data);
  return (
    <div bordered={false} style={{ marginTop: 5, padding: 0 }}>
      <Tabs defaultActiveKey="1" type="card">
        {/* Tab 1 */}
        <TabPane tab="Pooja Booking History" key="1">
          <AstrologerPoojaBookingHistory
            astrologer_id={data?.astrologerDetails?._id}
          />
        </TabPane>
        {/* Tab 2 */}
        <TabPane tab="Session History" key="2">
          <AstrologerSessionHistory astrologer_id={data?.astrologerDetails?._id} />
        </TabPane>

        {/* Tab 3 */}
        <TabPane tab="Transaction History" key="3">
          <AstroLedger userId={data?._id} />
        </TabPane>

        <TabPane tab="Withdrawal History" key="4">
          <AstroWithDrawRequest astrologerId={data?.astrologerDetails?._id} />
        </TabPane>


        <TabPane tab="Salary Slip" key="5">
          <SalarySlip userId={data?.astrologerDetails?._id} />
        </TabPane>

         <TabPane tab="Activity Analytics" key="6">
          <ActivityAnalytics astrologerId={data?.astrologerDetails?._id} />
        </TabPane>
      </Tabs>

    </div>
  );
}
