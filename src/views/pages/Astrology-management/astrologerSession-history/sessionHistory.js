/* eslint-disable react-hooks/exhaustive-deps */
import {
  Table,
  Button,
  Form,
  Row,
  Col,
  Popconfirm,
  Spin,
  Card,
  message,
  Input,
  Image,
  Space,
  Drawer,
  Tag,
  Modal,
  Select,
  Switch,
  Descriptions,
  Divider,
  List,
  DatePicker,
  Statistic,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import servicesSession from "../../../../services/session";
import Pagination from "../../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../../utils/util";
import { Tabs } from "antd";
// import CalendarAvailability from "./CalendarAvailability";
 
import dayjs from "dayjs";
import SessionHistoryTabs from "./sessionTab";

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;

export default function AstrologerSessionHistory({astrologer_id}) {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalEarning, setTotalEarning] = useState("")
  const [constants, setConstants] = useState({
    serviceType: util.constants()?.SERVICE?.TYPE || {},
    paymentStatus: util.constants()?.PAYMENT?.STATUS || {},
    sessionStatus:util?.constants().SERVICE?.STATUS||{}
  });

  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    astrologer_id:astrologer_id||null
  });

  const viewModalRef = useRef();

  const PAYMENT_STATUS = [
    { label: "PENDING", value: constants?.paymentStatus?.PENDING },
    { label: "PAID", value: constants?.paymentStatus?.PAID },
    { label: "REFUNDED", value: constants?.paymentStatus?.REFUNDED },
    { label: "FAILED", value: constants?.paymentStatus?.FAILED },
    { label: "CANCELLED", value: constants?.paymentStatus?.CANCELLED },
  ];

   const SESSION_STATUS = [
    { label: "PENDING", value: constants?.sessionStatus?.PENDING },
    { label: "COMPLETED", value: constants?.sessionStatus?.COMPLETED },
    { label: "CANCELLED", value: constants?.sessionStatus?.CANCELLED },
   // { label: "NO SHOW", value: constants?.sessionStatus?.NO_SHOW },
    //{ label: "ON GOING", value: constants?.sessionStatus?.ONGOING },
  ];

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 60,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "User Name",
      render: (v, row) => row?.user?.name || "N/A",
    },
    {
      title: "Astrologer Name",
      render: (v, row) => row?.astrologer?.display_name || "N/A",
    },
    {
      title: "Mode",
      dataIndex: "mode",
      render: (text, record) => {
        return (
          Object.entries(constants?.serviceType||{}).find(
            ([key, val]) => val === record?.mode
          )?.[0] || "-"
        );
      },
    },
    {
      title: "Start Time",
      dataIndex: "start_time",
      render: (text) =>
        text ? dayjs(text).format("DD MMM YYYY, hh:mm A") : "N/A",
    },
    {
      title: "End Time",
      dataIndex: "end_time",
      render: (text) =>
        text ? dayjs(text).format("DD MMM YYYY, hh:mm A") : "N/A",
    },
    {
      title: "Total Amount",
      dataIndex: "total_amount",
      render: (amount) => `₹${amount || 0}`,
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (text, record) => {
        return (
          Object.entries(constants?.sessionStatus || {}).find(
            ([key, val]) => val === record?.status
          )?.[0] || "-"
        );
      },
    },

    {
      title: "Action",
      dataIndex: "_id",
      width: 70,
      render: (v, row) => (
        <Space align="center">
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => viewModalRef.current.openView(row)}
          />
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    servicesSession
      .listSession(qData)
      .then((res) => {
        setData(res?.sessions?.map((v) => ({ ...v, key: v._id })));
        setTotalEarning(res?.overall_earning || 0)
        setQData({
          ...qData,
          limit: res?.pagination?.pageSize,
          page: res?.pagination?.currentPage,
          total: res?.pagination?.totalItems,
        });
      })
      .catch(() => {
        message.error("Failed to fetch data");
      })
      .finally(() => setLoading(false));
  }

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

  const tableProps = {
    bordered: true,
    loading,
    size: "small",
    title: () => <Search {...{ qData, setQData, list, PAYMENT_STATUS,SESSION_STATUS }} />,

    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
  };

  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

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
          List of Sessions
        </Space>
      }
       extra={<Row justify="end" gutter={12} align="middle">

        <Statistic
          title={null}
          value={totalEarning}
          prefix="Total Earning : ₹"
          valueStyle={{
            fontSize: 16,
            fontWeight: 500,
          }}
        />

      </Row>}
    >
      <Table
        {...tableProps}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
      />
      <ViewModal ref={viewModalRef} {...{ constants }} />
    </Card>
  );
}

function Search({ qData, setQData, list, PAYMENT_STATUS,SESSION_STATUS }) {
  return (
   <Form onSubmitCapture={() => {
      qData.page=1 // Reset page on search
      list();
    }}>
      <Row gutter={[12, 12]}>
        <Col span={5}>
          <Input
            placeholder="Search   "
            value={qData?.search}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
          />
        </Col>

        <Col span={5}>
          <Select
            placeholder="Filter by Payment Status"
            value={qData?.payment_status || undefined}
            onChange={(value) => setQData({ ...qData, payment_status: value })}
            style={{ width: "100%" }}
            allowClear
            options={PAYMENT_STATUS || []}
          ></Select>
        </Col>

        <Col span={5}>
          <Select
            placeholder="Filter by Session Status"
            value={qData?.status || undefined}
            onChange={(value) => setQData({ ...qData, status: value })}
            style={{ width: "100%" }}
            allowClear
            options={SESSION_STATUS || []}
          ></Select>
        </Col>

        {/* 📅 Date Range Filter */}
        <Col span={5}>
          <RangePicker
            style={{ width: "100%" }}
            value={
              qData?.start_date && qData?.end_date
                ? [dayjs(qData?.start_date), dayjs(qData?.end_date)]
                : null
            }
            onChange={(dates, dateStrings) =>
              setQData({
                ...qData,
                start_date: dateStrings?.[0] || null,
                end_date: dateStrings?.[1] || null,
              })
            }
            format="YYYY-MM-DD"
            allowClear
          />
        </Col>

        {/* Search Button */}
        <Col span={4}>
          <Button type="primary" htmlType="submit">
            Search
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

const ViewModal = forwardRef((props, ref) => {
  const { constants } = props;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});

  useImperativeHandle(ref, () => ({
    openView(viewData) {
      setData(viewData);
      setOpen(true);
    },
  }));

  return (
    <Modal
      style={{ top: 20 }}
      title="Session Details"
      destroyOnClose
      open={open}
      footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      onCancel={() => setOpen(false)}
      width={900}
    >
      <SessionHistoryTabs {...{ data, constants }} />
    </Modal>
  );
});
