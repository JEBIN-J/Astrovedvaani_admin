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
import servicesLedger from "../../../../services/ledger";
import Pagination from "../../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../../utils/util";
import { Tabs } from "antd";
// import CalendarAvailability from "./CalendarAvailability";

import dayjs from "dayjs";
import UserWallet from "./userWallet";
// import SessionTabs from "./sessiontab";

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;

export default function UserLedger({ userId }) {
  const roles = util.getRoles();
  const [ar, setAr] = useState({
    view: util.hasAccess([roles.SUPER_ADMIN,]),
    add: util.hasAccess([roles.SUPER_ADMIN, ]),
    edit: util.hasAccess([roles.SUPER_ADMIN, ]),
    delete: util.hasAccess([roles.SUPER_ADMIN,]),
  });
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [constants, setConstants] = useState({
    serviceType: util.constants()?.SERVICE?.TYPE || {},
    paymentStatus: util.constants()?.PAYMENT?.STATUS || {},
    sessionStatus: util?.constants().SERVICE?.STATUS || {},
    transactionType: util?.constants().TRANSACTION?.TYPE || {},
    direction: util?.constants().TRANSACTION?.DIRECTION || {},
  });
  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    userId: userId || null,
  });

  const viewModalRef = useRef();
  const userWalletRef = useRef();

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
    { label: "NO SHOW", value: constants?.sessionStatus?.NO_SHOW },
    { label: "ON GOING", value: constants?.sessionStatus?.ONGOING },
  ];

  const columns = [
     {
      title: "Mobile Number",
      dataIndex: "",
      render: (text, record) =>
        record?.user?.mobile ? `${record?.user?.mobile}` : "N/A",
    },

    {
      title: "Name",
      dataIndex: "Name",
      render: (text, record) =>
        record?.user?.name ? `${record?.user?.name}` : "N/A",
      
    },
    {
      title: "Transaction Time",
      dataIndex: "timestamp",
      render: (text) =>
        text ? dayjs(text).format("DD MMM YYYY, hh:mm A") : "N/A",
    },
    {
      title: "Type",
      dataIndex: "transaction_type",
      render: (type, record) =>
        Object.entries(constants?.transactionType || {}).find(
          ([key, val]) => val === record?.transaction_type
        )?.[0] || "-",
    },
    {
      title: "Credits",
      dataIndex: "direction",
      render: (_, record) =>
        record?.direction === constants?.direction?.CREDIT ? (
          <Tag color="green">Credit</Tag>
        ) : (
          "-"
        ), // or maybe the amount if you want
    },
    {
      title: "Debits",
      dataIndex: "direction",
      render: (_, record) =>
        record?.direction === constants?.direction?.DEBIT ? (
          <Tag color="red">Debit</Tag>
        ) : (
          "-"
        ),
    },
    {
      title: "Final Amount",
      dataIndex: "final_amount",
      render: (amount) => `₹${amount || 0}`,
    },
    {
      title: "Status",
      dataIndex: "payment_status",
      render: (status, record) =>
        Object.entries(constants?.paymentStatus || {}).find(
          ([key, val]) => val === record?.payment_status
        )?.[0] || "-",
    },

    {
      title: "Closing Balance",
      dataIndex: "closing_balance",
      render: (amount) => `₹${amount || 0}`,
    },
    {
      title: "Remark",
      dataIndex: "remarks",
    },

    // {
    //   title: "Action",
    //   dataIndex: "_id",
    //   width: 80,
    //   render: (v, row) => (
    //     <Space align="center">
    //       {/* <Popconfirm title="Delete?">
    //         <Button
    //           size="small"
    //           type="primary"
    //           danger
    //           icon={<DeleteOutlined />}
    //         />
    //       </Popconfirm> */}
    //       <Button
    //         type="primary"
    //         size="small"
    //         icon={<EyeOutlined />}
    //         // onClick={() => viewModalRef.current.openView(row)}
    //       />
    //     </Space>
    //   ),
    // },
  ];

  function list() {
    setLoading(true);
    servicesLedger
      .listLedger(qData)
      .then((res) => {
        setData(res?.data?.map((v) => ({ ...v, key: v._id })));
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
    title: () => (
      <Search {...{ qData, setQData, list, PAYMENT_STATUS, SESSION_STATUS }} />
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
        <Space>
          {/* <Button
            type="dashed"
            danger
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          >
            Back
          </Button> */}
          List of Transactions
        </Space>
      }
      extra={<Row justify="end" gutter={12} align="middle">

       { ar.view? <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => userWalletRef.current.openForm()}
          >
             Wallet Adjustment
          </Button>
        </Col>:null}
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
      <UserWallet ref={userWalletRef}  {...{ list, constants, userId, }} />
    </Card>
  );
}

function Search({ qData, setQData, list, PAYMENT_STATUS, SESSION_STATUS }) {
  return (
    <Form onSubmitCapture={() => {
      qData.page = 1; // Reset page on search // Reset page on search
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
      {/* <SessionTabs {...{ data, constants }} /> */}
    </Modal>
  );
});

