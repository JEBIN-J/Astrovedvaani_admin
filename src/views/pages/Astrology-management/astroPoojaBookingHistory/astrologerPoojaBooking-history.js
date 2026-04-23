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
  Cascader,
  Tabs,
  Avatar,
  Divider,
  Typography,
  DatePicker,
  Tooltip,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import servicesPoojaBooking from "../../../../services/poojaBooking";
import servicesAstrologer from "../../../../services/astrologer";
import Pagination from "../../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../../utils/util";
import { AntdMsg } from "../../../../utils/Antd";
 
import TabPane from "antd/es/tabs/TabPane";
import dayjs from "dayjs";
import AstroExpandPoojaHistory from "./astroExpandPoojaHistory";
// import AstrologerCard from "./AstrologerCard";
const { SHOW_CHILD } = Cascader;

const { Title, Text } = Typography;

export default function AstrologerPoojaBookingHistory({ astrologer_id }) {
  console.log("Astrologer ID:", astrologer_id);
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [astrologers, setAstrologers] = useState([]);
  const [astrologerConstants, setAstrologerConstants] = useState(
    util.constants()?.USER?.ROLE || {}
  );
  const [bookingConstants, setBookingConstants] = useState(
    util.constants()?.ORDER || {}
  );
  const [paymentConstants, setPaymentConstants] = useState(
    util.constants()?.PAYMENT || {}
  );
  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    astrologer_id: astrologer_id || "",
  });

  const BOOKINGH_STATUS = [
    { label: "PLACED", value: bookingConstants?.STATUS?.PLACED },
    { label: "PROCESSING", value: bookingConstants?.STATUS?.PROCESSING },
    { label: "SHIPPED", value: bookingConstants?.STATUS?.SHIPPED },
    { label: "DELIVERED", value: bookingConstants?.STATUS?.DELIVERED },
    { label: "CANCELLED", value: bookingConstants?.STATUS?.CANCELLED },
    { label: "PENDING", value: bookingConstants?.STATUS?.PENDING },
  ];

  const PAYMENT_STATUS = [
    { label: "PENDING", value: paymentConstants?.STATUS?.PENDING },
    { label: "PAID", value: paymentConstants?.STATUS?.PAID },
    { label: "REFUNDED", value: paymentConstants?.STATUS?.REFUNDED },
    { label: "FAILED", value: paymentConstants?.STATUS?.FAILED },
    { label: "CANCELLED", value: paymentConstants?.STATUS?.CANCELLED },
  ];

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Image",
      render: (v, row) => (
        <Image
          width={50}
          height={50}
          src={row?.image_url || "/images/no-image.png"}
          alt="Pooja Image"
        />
      ),
    },
    {
      title: " Pooja Name",
      render: (v, row) => {
        return <span>{row?.pooja?.name || "-"}</span>;
      },
    },

    {
      title: " User Name",
      render: (v, row) => {
        return <span>{row?.user?.name || "-"}</span>;
      },
    },

    {
      title: "Order Date",
      dataIndex: "createdAt",
      render: (v) => (v ? dayjs(v)?.format("DD MMM YYYY") : "-"),
    },

    {
      title: "Total Amount",
      render: (v, row) => {
        return (
          <span>
            ₹{row?.price_snapshot?.final_price?.toLocaleString("en-IN") || 0}
          </span>
        );
      },
    },
    {
      title: "Booking Status",
      render: (v, row) => {
        let statusLabel = "-";
        for (let key in bookingConstants?.STATUS) {
          if (bookingConstants?.STATUS[key] === row?.booking_status) {
            statusLabel = key;
            break;
          }
        }
        return <Tag>{statusLabel || "-"}</Tag>;
      },
    },

    {
      title: "Payment Status",
      render: (v, row) => {
        let statusLabel = "-";
        for (let key in paymentConstants?.STATUS) {
          if (paymentConstants?.STATUS[key] === row?.payment_status) {
            statusLabel = key;
            break;
          }
        }
        return <Tag>{statusLabel || "-"}</Tag>;
      },
    },

    {
      title: " Astrologer",
      render: (v, row) => {
        return (
          <span>
            {row?.astrologer ? (
              <Tag color="blue">{row?.astrologer?.display_name || "-"}</Tag>
            ) : (
              <Tag color="red">Not Assigned</Tag>
            )}
          </span>
        );
      },
    },
  ];

  function list() {
    setLoading(true);
    servicesPoojaBooking
      .listPoojaBooking(qData)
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

  const deleteData = (id) => {
    servicesPoojaBooking
      .delete(id)
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      });
  };

  const activeHandler = (id) => {
    servicesPoojaBooking
      .poojaToggle(id)
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      });
  };

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

  const tableProps = {
    bordered: true,
    loading,
    size: "small",
    title: () => (
      <Search {...{ qData, setQData, list, BOOKINGH_STATUS, PAYMENT_STATUS }} />
    ),
    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
  };

  //   function buildCategoryTree(data) {
  //     const map = {};
  //     const roots = [];

  //     data.forEach((item) => {
  //       map[item._id] = {
  //         label: item?.name,
  //         value: item?._id,
  //         children: [],
  //       };
  //     });

  //     data.forEach((item) => {
  //       if (item?.parent_category) {
  //         map[item?.parent_category]?.children.push(map[item._id]);
  //       } else {
  //         roots.push(map[item._id]);
  //       }
  //     });

  //     // Remove empty children arrays
  //     function clean(node) {
  //       if (!node.children?.length) {
  //         delete node.children;
  //       } else {
  //         node.children?.forEach(clean);
  //       }
  //     }

  //     roots.forEach(clean);
  //     return roots;
  //   }

  //   useEffect(() => {

  //     servicesCategory.listCategory().then((res) => {
  //       console.log("Category Data:", res?.data);

  //       const treeData = buildCategoryTree(res?.data);
  //       console.log("Category Tree:", treeData);

  //       setCategory(treeData || []);
  //     });
  //   }, [qData.page, qData.limit]);

  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

  useEffect(() => {
    servicesAstrologer
      .listAstrologer({ role: astrologerConstants?.ASTROLOGER })
      .then((res) => {
        setAstrologers(res?.data);
      })
      .catch((err) => {});
  }, []);

  return (
    <Card
      bordered={false}
      size="small"
      title={<Space>List of Pooja Purchase History</Space>}
      extra={
        <Row justify="end" gutter={12}>
          <Col>
            {selected.length > 0 && (
              <Popconfirm
                title="Are you sure to delete selected images?"
                onConfirm={() => deleteData(selected)}
                okText="Yes"
                cancelText="No"
              >
                <Button type="primary" danger icon={<DeleteOutlined />}>
                  Delete Selected
                </Button>
              </Popconfirm>
            )}
          </Col>
          {/* <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => addNewModalRef.current.openForm()}
            >
              Add New
            </Button>
          </Col> */}
        </Row>
      }
    >
      <Table
        {...tableProps}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
        expandable={{
          expandedRowRender: (record) => (
          <AstroExpandPoojaHistory {...{ record, paymentConstants}} />
          ),

          rowExpandable: (record) => true, // Optional condition if you want to restrict expansion
        }}
      />
    </Card>
  );

  function Search({ qData, setQData, list, BOOKINGH_STATUS, PAYMENT_STATUS }) {
    return (
     <Form onSubmitCapture={() => {
      qData.page=1 // Reset page on search
      list();
    }}>
        <Row gutter={12}>
          {/* Payment Status Filter */}
          <Col span={6}>
            <Select
              placeholder="Filter by Booking Status"
              value={qData?.booking_status || undefined}
              onChange={(value) =>
                setQData({ ...qData, booking_status: value })
              }
              style={{ width: "100%" }}
              allowClear
              options={BOOKINGH_STATUS || []}
            ></Select>
          </Col>

          <Col span={6}>
            <Select
              placeholder="Filter by Payment Status"
              value={qData?.payment_status || undefined}
              onChange={(value) =>
                setQData({ ...qData, payment_status: value })
              }
              style={{ width: "100%" }}
              allowClear
              options={PAYMENT_STATUS || []}
            ></Select>
          </Col>

          <Col span={6}>
            <Select
              placeholder="Filter by Is Astrologer Assigned"
              value={qData?.is_astrologer_assigned || undefined}
              onChange={(value) =>
                setQData({ ...qData, is_astrologer_assigned: value })
              }
              style={{ width: "100%" }}
              allowClear
            >
              <Select.Option value={true}> Assigned </Select.Option>
              <Select.Option value={false}> Not Assigned </Select.Option>
            </Select>
          </Col>

          {/* Search Button */}
          <Col span={3}>
            <Button type="primary" htmlType="submit">
              Search
            </Button>
          </Col>
        </Row>
      </Form>
    );
  }
}
