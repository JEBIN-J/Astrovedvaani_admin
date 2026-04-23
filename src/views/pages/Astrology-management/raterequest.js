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
  Space,
  Tag,
  Modal,
  Select,
  Typography,
  DatePicker,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import servicesRateRequest from "../../../services/raterequest";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";
import dayjs from "dayjs";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export default function RateRequest() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qData, setQData] = useState({ page: 1, limit: 10 });

  const updateStatusModalRef = useRef();

  const RATE_REQUEST_STATUS = {
    PENDING: 300,
    APPROVED: 301,
    REJECTED: 302,
  };

  const STATUS_OPTIONS = [
    { label: "Pending", value: RATE_REQUEST_STATUS.PENDING },
    { label: "Approved", value: RATE_REQUEST_STATUS.APPROVED },
    { label: "Rejected", value: RATE_REQUEST_STATUS.REJECTED },
  ];

  const SERVICE_TYPE_MAP = {
    400: "Chat",
    401: "Call",
    402: "Video Call",
  };

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Astrologer",
      render: (v, row) => (
        <div>
          <strong>{row?.astrologer?.displayName || "-"}</strong>
          <div style={{ fontSize: 12, color: "#666" }}>
            Exp: {row?.astrologer?.experience || 0} yrs
          </div>
        </div>
      ),
    },
    {
      title: "User",
      render: (v, row) => (
        <div>
          <div>{row?.user?.name || "-"}</div>
          <div style={{ fontSize: 12, color: "#666" }}>{row?.user?.mobile}</div>
        </div>
      ),
    },
    {
      title: "Service Type",
      render: (v, row) =>
        SERVICE_TYPE_MAP[row?.serviceType] || row?.serviceType,
    },
    {
      title: "Current Rate",
      render: (v, row) => (
        <div>
          ₹{row?.current?.rate || 0}
          {row?.current?.commissionPct && (
            <div style={{ fontSize: 12 }}>
              Commission: {row.current.commissionPct}%
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Requested Rate",
      render: (v, row) => (
        <div>
          <strong>₹{row?.requested?.rate || 0}</strong>
          {row?.requested?.commissionPct && (
            <div style={{ fontSize: 12 }}>
              Commission: {row.requested.commissionPct}%
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Status",
      render: (v, row) => {
        const status = Number(row?.status);
        let color = "orange";
        let label = "Pending";

        if (status === RATE_REQUEST_STATUS.APPROVED) {
          color = "green";
          label = "Approved";
        } else if (status === RATE_REQUEST_STATUS.REJECTED) {
          color = "red";
          label = "Rejected";
        }
        return <Tag color={color}>{label}</Tag>;
      },
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      render: (v) => (v ? dayjs(v).format("DD MMM YYYY HH:mm") : "-"),
    },
    {
      title: "Action",
      dataIndex: "_id",
      width: 120,
      render: (v, row) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => updateStatusModalRef.current.openForm(row)}
          ></Button>

          <Popconfirm
            title="Are you sure to delete this request?"
            onConfirm={() => deleteData(row.id)}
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
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    servicesRateRequest
      .listRateRequests(qData)
      .then((res) => {
        setData(res?.data?.map((v) => ({ ...v, key: v.id })));
        setQData({
          ...qData,
          limit: res?.pagination?.pageSize || qData.limit,
          page: res?.pagination?.currentPage || qData.page,
          total: res?.pagination?.totalItems,
        });
      })
      .catch(() => {
        message.error("Failed to fetch rate requests");
      })
      .finally(() => setLoading(false));
  }

  const deleteData = (id) => {
    servicesRateRequest
      .delete(id)
      .then((res) => {
        message.success(res?.message || "Deleted successfully");
        list();
      })
      .catch((err) => {
        message.error(err?.message || "Delete failed");
      });
  };

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

  const tableProps = {
    bordered: true,
    loading,
    title: () => <Search {...{ qData, setQData, list, STATUS_OPTIONS }} />,
    size: "small",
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
          Rate Requests
        </Space>
      }
      extra={null}
    >
      <Table
        {...tableProps}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "max-content" }}
      />

      <UpdateStatusForm ref={updateStatusModalRef} {...{ list }} />
    </Card>
  );
}

function Search({ qData, setQData, list, STATUS_OPTIONS }) {
  return (
    <Form
      onSubmitCapture={() => {
        qData.page = 1;
        list();
      }}
    >
      <Row gutter={[12, 12]}>
        <Col span={6}>
          <Input
            placeholder="Search by Astrologer / User"
            value={qData.search}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
          />
        </Col>

        <Col span={6}>
          <Select
            placeholder="Filter by Status"
            value={qData?.status || undefined}
            onChange={(value) => setQData({ ...qData, status: value })}
            style={{ width: "100%" }}
            allowClear
            options={STATUS_OPTIONS}
          />
        </Col>

        <Col span={3}>
          <Button type="primary" htmlType="submit">
            Search
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

const UpdateStatusForm = forwardRef(({ list }, ref) => {
  const [open, setOpen] = useState(false);
  const [record, setRecord] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);
  const [status, setStatus] = useState(null);
  const [reason, setReason] = useState("");

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setRecord(dt || {});
      setStatus(dt?.status || null);
      setReason("");
    },
  }));

  const handleSave = () => {
    if (!status) {
      message.warning("Please select status");
      return;
    }

    setAjxRequesting(true);
    servicesRateRequest
      .updateStatus(record.id, {
        status,
        reason: reason.trim() || undefined,
      })
      .then((res) => {
        AntdMsg(res.message || "Status updated successfully");
        list();
        setOpen(false);
      })
      .catch((err) => {
        AntdMsg(err.message, "error");
      })
      .finally(() => setAjxRequesting(false));
  };

  return (
    <Modal
      title="Update Rate Request Status"
      style={{ top: 20 }}
      open={open}
      onOk={handleSave}
      okButtonProps={{ disabled: ajxRequesting }}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={600}
      footer={[
        <Button key="cancel" onClick={() => setOpen(false)}>
          Cancel
        </Button>,
        <Button
          key="save"
          type="primary"
          onClick={handleSave}
          loading={ajxRequesting}
        >
          Save
        </Button>,
      ]}
    >
      <Spin spinning={ajxRequesting}>
        <Form layout="vertical">
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item label="Astrologer">
                <strong>{record?.astrologer?.displayName}</strong>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Current Rate">
                <strong>₹{record?.current?.rate}</strong>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Requested Rate">
                <strong>₹{record?.requested?.rate}</strong>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Service Type">
                <strong>
                  {" "}
                  {record?.serviceType === 400
                    ? "Chat"
                    : record?.serviceType === 401
                      ? "Call"
                      : record?.serviceType === 402
                        ? "Video Call"
                        : record?.serviceType}
                </strong>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Status" required>
                <Select
                  value={status}
                  onChange={setStatus}
                  placeholder="Select Status"
                  options={[
                    { label: "Pending", value: 300 },
                    { label: "Approved", value: 301 },
                    { label: "Rejected", value: 302 },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Reason (Optional)">
                <Input.TextArea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter reason for approval/rejection"
                  rows={4}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});
