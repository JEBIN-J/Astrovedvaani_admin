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
  Typography,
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
import servicesSession from "../../../services/session";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../utils/util";
import { Tabs } from "antd";
// import CalendarAvailability from "./CalendarAvailability";

import dayjs from "dayjs";
import SessionTabs from "./sessiontab";

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;
const { Text } = Typography;

export default function AllSession() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [extraData, setExtraData] = useState({});
  const [loading, setLoading] = useState(false);
  const [constants, setConstants] = useState({
    serviceType: util.constants()?.SERVICE?.TYPE || {},
    paymentStatus: util.constants()?.PAYMENT?.STATUS || {},
    sessionStatus: util?.constants().SERVICE?.STATUS || {},
    sessionStatus: util?.constants().SERVICE?.STATUS || {},
  });

  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
  });

  const viewModalRef = useRef();

  const PAYMENT_STATUS = [
    { label: "PENDING", value: constants?.paymentStatus?.PENDING },
    { label: "PAID", value: constants?.paymentStatus?.PAID },
    { label: "REFUNDED", value: constants?.paymentStatus?.REFUNDED },
    { label: "FAILED", value: constants?.paymentStatus?.FAILED },
    // { label: "CANCELLED", value: constants?.paymentStatus?.CANCELLED },
  ];

  const SESSION_STATUS = [
    { label: "PENDING", value: constants?.sessionStatus?.PENDING },
    { label: "COMPLETED", value: constants?.sessionStatus?.COMPLETED },
    { label: "CANCELLED", value: constants?.sessionStatus?.CANCELLED },
    { label: "ASTROLOGER NO RESPONSE", value: constants?.sessionStatus?.ASTROLOGER_NO_RESPONSE },
    // { label: "ON GOING", value: constants?.sessionStatus?.ONGOING },
  ];

  const SESSION_MODE = [
    { label: "CHAT", value: constants?.serviceType?.CHAT },
    { label: "CALL", value: constants?.serviceType?.CALL },
    { label: "VIDEO", value: constants?.serviceType?.VIDEO },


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
          Object.entries(constants?.serviceType || {}).find(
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
      render: (amount, record) => {
        return record?.status === constants?.sessionStatus?.COMPLETED ? `₹${amount} ` || 0 : "-"
      },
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
      title: "Reason",
      dataIndex: "status_reason",
      render: (value) => {
        try {
          const reason = Object?.entries(
            util?.constants?.()?.SERVICE?.STATUS_REASON || {}
          )
            .flatMap(([_, reasons]) =>
              Object?.entries(reasons || {})
            )
            .find(([_, val]) => val === value)?.[0];

          return reason
            ? reason
              .replaceAll("_", " ")
              .toLowerCase()
              .replace(/\b\w/g, (c) => c.toUpperCase())
            : "-";
        } catch {
          return "-";
        }
      },
    },

    {
      title: "Action",
      dataIndex: "_id",
      width: 80,
      render: (v, row) => (
        <Space align="center">
          {/* <Popconfirm title="Delete?">
            <Button
              size="small"
              type="primary"
              danger
              icon={<DeleteOutlined />}
            />
          </Popconfirm> */}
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
        setQData({
          ...qData,
          limit: res?.pagination?.pageSize,
          page: res?.pagination?.currentPage,
          total: res?.pagination?.totalItems,
        });
        setExtraData(res?.stats || {})
      })
      .catch((e) => {
        message.error(e?.message||"");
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
    title: () => (
      <Search {...{ qData, setQData, list, PAYMENT_STATUS, SESSION_STATUS, SESSION_MODE }} />
    ),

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
        <>
          <Row gutter={16} justify="space-between" align="middle">
            <Col span={6} >
              <Space style={{ paddingBottom: 5, paddingTop: 5 }}>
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
            </Col>
            {/* <Col span={6} justify="end" align="right">
              <Statistic
                title={null}
                value={extraData?.overall_earning || 0}
                prefix="Total Earning : ₹"
                valueStyle={{
                  fontSize: 16,
                  fontWeight: 500,
                }}
              />
            </Col> */}
          </Row>

          <Row gutter={[16, 5]} style={{ marginBottom: 16 }}>
            <Col span={8} >
              <Card size="small" >
                <Statistic title="Total" value={extraData?.total_sessions_count || 0} valueStyle={{ fontSize: 16 }} />
              </Card>
            </Col>

            <Col span={8}>
              <Card size="small">
                <Statistic title="Attempted" value={extraData?.attempted_sessions_count || 0} valueStyle={{ fontSize: 16 }} />
              </Card>
            </Col>

            <Col span={8}>
              <Card size="small">
                <Statistic title="Unattempted" value={extraData?.non_attempted_sessions_count || 0} valueStyle={{ fontSize: 16 }} />
              </Card>
            </Col>

            <Col span={24}>


              <Card size="small" >
                <Row>
                  <Col span={8}>
                    <Space direction="horizontal" >
                      <Text>
                        Total: <Text strong>₹{extraData?.revenue?.total_earning || 0}</Text>
                      </Text>
                    </Space>
                  </Col>
                  <Col span={8}>
                    <Space direction="horizontal" >
                      <Text>
                        Astrologer Share: <Text strong>₹{extraData?.revenue?.astrologer_earning || 0}</Text>
                      </Text>
                    </Space>
                  </Col>
                  <Col span={8}>
                    <Space direction="horizontal" >
                      <Text>
                        Admin Share: <Text strong>₹{extraData?.revenue?.admin_earning || 0}</Text>
                      </Text>
                    </Space>
                  </Col>

                </Row>
              </Card>

            </Col>
          </Row>
        </>
      }

    >
      <Table
        {...tableProps}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
      />
      <ViewModal ref={viewModalRef} {...{ constants }} />
    </Card >
  );
}

function Search({ qData, setQData, list, PAYMENT_STATUS, SESSION_STATUS, SESSION_MODE }) {
  return (
    <Form onSubmitCapture={() => {
      qData.page = 1 // Reset page on search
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

        {/* <Col span={5}>
          <Select
            placeholder="Filter by Payment Status"
            value={qData?.payment_status || undefined}
            onChange={(value) => setQData({ ...qData, payment_status: value })}
            style={{ width: "100%" }}
            allowClear
            options={PAYMENT_STATUS || []}
          ></Select>
        </Col> */}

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

        <Col span={5}>
          <Select
            placeholder="Filter by Mode"
            value={qData?.mode || undefined}
            onChange={(value) => setQData({ ...qData, mode: value })}
            style={{ width: "100%" }}
            allowClear
            options={SESSION_MODE || []}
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
      <SessionTabs {...{ data, constants }} />
    </Modal>
  );
});
