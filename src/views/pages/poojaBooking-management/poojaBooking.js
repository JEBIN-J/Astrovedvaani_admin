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
  Tag,
  Modal,
  Select,
  Cascader,
  Typography,
  DatePicker,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  ArrowLeftOutlined,
  VerticalAlignBottomOutlined,
} from "@ant-design/icons";
import {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import servicesPoojaBooking from "../../../services/poojaBooking";
import servicesAstrologer from "../../../services/astrologer";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";
import dayjs from "dayjs";
import AstrologerCard from "./AstrologerCard";
import Expand from "./expandPoojaBooking";
import ExpandPoojaBooking from "./expandPoojaBooking";
// import { exportPoojaBookingsToExcel } from "../../../utils/AllExport/exportPoojaBookingsToExcel";
const { SHOW_CHILD } = Cascader;

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export default function PoojaBooking() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [astrologers, setAstrologers] = useState([]);
  const [astrologerConstants, setAstrologerConstants] = useState(
    util.constants()?.USER?.ROLE || {},
  );
  const [bookingConstants, setBookingConstants] = useState(
    util.constants()?.ORDER || {},
  );
  const [paymentConstants, setPaymentConstants] = useState(
    util.constants()?.PAYMENT || {},
  );
  const [qData, setQData] = useState({ page: 1, limit: 10 });

  const addNewModalRef = useRef();
  const assignedAstrologerModalRef = useRef();

  const BOOKINGH_STATUS = [
    { label: "COMPLETED", value: bookingConstants?.STATUS?.COMPLETED },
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
          src={row?.pooja?.image_url || "/images/no-image.png"}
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
      title: "Assign Astrologer",
      render: (v, row) => {
        const isAssigned = !!row?.astrologer; // check if astrologer already assigned
        return isAssigned ? (
          <Space>
            {/* <span>{row.astrologer.name}</span> */}
            <Button
              type="default"
              size="small"
              onClick={() => assignedAstrologerModalRef.current.openForm(row)}
            >
              Change
            </Button>
          </Space>
        ) : (
          <Space>
            <Button
              type="primary"
              size="small"
              onClick={() => assignedAstrologerModalRef.current.openForm(row)}
            >
              Assign
            </Button>
          </Space>
        );
      },
    },

    {
      title: "Action",
      dataIndex: "_id",
      width: 100,
      render: (v, row) => (
        <Space align="center">
          <Popconfirm
            title="Are you sure to delete this?"
             onConfirm={() => deleteData(row._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="primary"
              size="small"
              danger
              icon={<DeleteOutlined />}
            />
          </Popconfirm>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => addNewModalRef.current.openForm(row)}
          />

          {row?.invoice && (
            <Button
              type="primary"
              size="small"
              icon={<VerticalAlignBottomOutlined />}
              onClick={() => {
                if (row?.invoice?.invoiceUrl) {
                  window.open(row?.invoice?.invoiceUrl, "_blank");
                }
              }}
            />
          )}
        </Space>
      ),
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
        message.success(res?.message || "success");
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
    title: () => (
      <Search {...{ qData, setQData, list, BOOKINGH_STATUS, PAYMENT_STATUS }} />
    ),
    size: "small",
    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
  };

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

  const exportToCSV = () => {
    if (!data.length) {
      message.warning("No data to export");
      return;
    }

    const headers = [
      "Pooja Name",
      "User Name",
      "Order Date",
      "Total Amount",
      "Booking Status",
      "Payment Status",
      "Astrologer Assigned",
    ];

    const rows = data.map((row) => {
      // Booking Status label
      let bookingStatus = "-";
      for (let key in bookingConstants?.STATUS) {
        if (bookingConstants?.STATUS[key] === row?.booking_status) {
          bookingStatus = key;
          break;
        }
      }

      // Payment Status label
      let paymentStatus = "-";
      for (let key in paymentConstants?.STATUS) {
        if (paymentConstants?.STATUS[key] === row?.payment_status) {
          paymentStatus = key;
          break;
        }
      }

      return [
        row?.pooja?.name || "-",
        row?.user?.name || "-",
        row?.createdAt ? dayjs(row.createdAt).format("DD MMM YYYY") : "-",
        row?.price_snapshot?.final_price || 0,
        bookingStatus,
        paymentStatus,
        row?.astrologer ? "Yes" : "No",
      ];
    });

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", `pooja_booking_${Date.now()}.csv`);

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
          List of Pooja Booking
        </Space>
      }
      extra={
        <Row justify="end" gutter={12}>
          {/* <Col>
            <button
              onClick={() =>
                exportPoojaBookingsToExcel(data || [], paymentConstants)
              }
            >
              Download Excel
            </button>
          </Col> */}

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
            <ExpandPoojaBooking {...{ record, paymentConstants }} />
          ),

          rowExpandable: (record) => true, // Optional condition if you want to restrict expansion
        }}
      />

      <AddForm
        ref={addNewModalRef}
        {...{ list, bookingConstants, BOOKINGH_STATUS }}
      />
      <AsignAstrologerForm
        ref={assignedAstrologerModalRef}
        {...{ list, astrologers }}
      />
    </Card>
  );
}

function Search({ qData, setQData, list, BOOKINGH_STATUS, PAYMENT_STATUS }) {
  return (
    <Form
      onSubmitCapture={() => {
        qData.page = 1; // Reset page on search
        list();
      }}
    >
      {/* <Row gutter={12}> */}

      <Row gutter={[12, 12]}>
        <Col span={6}>
          <Input
            placeholder="Search by name  "
            value={qData.key}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
          />
        </Col>

        {/* Payment Status Filter */}
        <Col span={6}>
          <Select
            placeholder="Filter by Booking Status"
            value={qData?.booking_status || undefined}
            onChange={(value) => setQData({ ...qData, booking_status: value })}
            style={{ width: "100%" }}
            allowClear
            options={BOOKINGH_STATUS || []}
          ></Select>
        </Col>

        <Col span={6}>
          <Select
            placeholder="Filter by Payment Status"
            value={qData?.payment_status || undefined}
            onChange={(value) => setQData({ ...qData, payment_status: value })}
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

        {/* Date wise filter */}
        <Col span={6}>
          <RangePicker
            style={{ width: "100%" }}
            placeholder={["Order Start", "Order End"]}
            value={[
              qData.pooja_start_date ? dayjs(qData.pooja_start_date) : null,
              qData.pooja_end_date ? dayjs(qData.pooja_end_date) : null,
            ]}
            onChange={(dates, dateStrings) =>
              setQData({
                ...qData,
                pooja_start_date: dateStrings?.[0] || null,
                pooja_end_date: dateStrings?.[1] || null,
              })
            }
            format="YYYY-MM-DD"
            allowClear
          />
        </Col>

        <Col span={6}>
          <RangePicker
            style={{ width: "100%" }}
            placeholder={["Schedule Start", "Schedule End"]}
            value={[
              qData.booking_start_date ? dayjs(qData.booking_start_date) : null,
              qData.booking_end_date ? dayjs(qData.booking_end_date) : null,
            ]}
            onChange={(dates, dateStrings) =>
              setQData({
                ...qData,
                booking_start_date: dateStrings?.[0] || null,
                booking_end_date: dateStrings?.[1] || null,
              })
            }
            format="YYYY-MM-DD"
            allowClear
          />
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

const AddForm = forwardRef(
  ({ list, BOOKINGH_STATUS, bookingConstants }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    useImperativeHandle(ref, () => ({
      openForm(dt) {
        setOpen(true);
        setData(dt ? { ...dt, booking_id: dt._id } : {});
      },
    }));

    const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

    // const saveAdd = () => {
    //   setAjxRequesting(true);
    //   servicesPoojaBooking
    //     .addPooja(data)
    //     .then((res) => {
    //       AntdMsg(res.message);
    //       list();
    //       setOpen(false);
    //     })
    //     .catch((err) => {
    //       AntdMsg(err.message, "error");
    //     })
    //     .finally(() => setAjxRequesting(false));
    // };

    const saveEdit = () => {
      setAjxRequesting(true);
      servicesPoojaBooking
        .updateAstrologer({
          booking_status: data?.booking_status,
          admin_remarks: data?.admin_remarks,
          scheduled_at: data?.scheduled_at,
          booking_id: data?.booking_id,
        })
        .then((res) => {
          AntdMsg(res.message || "success");
          list();
          setOpen(false);
        })
        .catch((err) => {
          AntdMsg(err.message, "error");
        })
        .finally(() => setAjxRequesting(false));
    };

    const save = () => {
      if (data._id) {
        saveEdit();
      } else {
        // saveAdd();
      }
    };

    return (
      <Modal
        title={data._id ? "Edit Pooja Booking" : "Add Pooja Booking"}
        style={{ top: 20 }}
        open={open}
        onOk={save}
        okButtonProps={{ disabled: ajxRequesting }}
        onCancel={() => setOpen(false)}
        destroyOnClose
        maskClosable={false}
        width={800}
        footer={[
          <Button key="cancel" onClick={() => setOpen(false)}>
            Cancel
          </Button>,
          <Button key="save" type="primary" onClick={save}>
            Save
          </Button>,
        ]}
      >
        <Spin spinning={ajxRequesting}>
          <Form layout="vertical">
            <Row gutter={20} style={{ marginTop: 20 }}>
              {/* Existing fields here */}

              <Col span={12}>
                <Form.Item label="Booking Status">
                  <Select
                    value={
                      data?.booking_status === bookingConstants?.STATUS?.PLACED
                        ? "PLACED"
                        : data?.booking_status
                    }
                    onChange={(value) =>
                      handleChange({ booking_status: value })
                    }
                    placeholder="Select Status"
                    options={BOOKINGH_STATUS || []}
                  ></Select>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Scheduled At">
                  <DatePicker
                    showTime
                    style={{ width: "100%" }}
                    value={
                      data?.scheduled_at ? dayjs(data?.scheduled_at) : null
                    }
                    onChange={(date) =>
                      handleChange({
                        scheduled_at: date ? date.toISOString() : null,
                      })
                    }
                    placeholder="Select date and time"
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item label="Admin Remarks">
                  <Input.TextArea
                    value={data?.admin_remarks}
                    onChange={(e) =>
                      handleChange({ admin_remarks: e.target.value })
                    }
                    placeholder="Add your remarks"
                    rows={3}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Spin>
      </Modal>
    );
  },
);

const AsignAstrologerForm = forwardRef(({ list, astrologers }, ref) => {
  const [open, setOpen] = useState(false);
  const [asignData, setAsignData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setAsignData(
        dt
          ? { booking_id: dt?._id, astrologer_user_id: dt?.astrologer?._id }
          : {},
      );
    },
  }));

  const saveAdd = () => {
    setAjxRequesting(true);
    servicesPoojaBooking
      .asignAstrologer(asignData)
      .then((res) => {
        AntdMsg(res.message || "success");
        list();
        setOpen(false);
      })
      .catch((err) => {
        AntdMsg(err.message, "error");
      })
      .finally(() => setAjxRequesting(false));
  };

  const save = () => {
    saveAdd();
  };

  return (
    <Modal
      title={"Astrologers"}
      style={{ top: 20 }}
      open={open}
      onOk={save}
      okButtonProps={{ disabled: ajxRequesting }}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={1200}
      footer={[
        <Button key="cancel" onClick={() => setOpen(false)}>
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={save}>
          Save
        </Button>,
      ]}
    >
      <AstrologerCard {...{ asignData, setAsignData }} />
    </Modal>
  );
});
