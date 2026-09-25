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
  Modal,
  Select,
  Switch,
  DatePicker,
  Tag,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";

import promotionService from "../../../services/astrologer-promotion";
import servicesAstrologer from "../../../services/astrologer";
import Pagination from "../../components/Pagination";

const { RangePicker } = DatePicker;

export default function PromotionManagement() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const addModalRef = useRef();

  const columns = [
    { title: "S.No", width: 60, render: (_, __, i) => i + 1 + (qData.page - 1) * qData.limit },
    { title: "Title", dataIndex: "title" },
    {
      title: "Astrologers",
      render: (row) => {
        const names = row?.astrologers?.map((a) => a?.display_name || "N/A") || [];
        return names.length ? names.join(", ") : <Tag color="blue">All Astrologers</Tag>;
      },
    },
    {
      title: "Period",
      render: (row) => `${moment(row.startDate).format("DD MMM")} - ${moment(row.endDate).format("DD MMM YYYY")}`,
    },
    {
      title: "Status",
      render: (row) => <Tag color={row.isActive ? "green" : "red"}>{row.isActive ? "Active" : "Inactive"}</Tag>,
    },
    {
      title: "Action",
      width: 110,
      render: (_, row) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => addModalRef.current.openForm(row)} />
          <Popconfirm title="Delete this promotion?" onConfirm={() => handleDelete(row._id)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const list = () => {
    setLoading(true);

    promotionService
      .listPromotions(qData)
      .then((res) => {
        setData((res?.data || []).map((v) => ({ ...v, key: v._id })));

        setQData((prev) => ({
          ...prev,
          total: res?.pagination?.totalItems || 0,
        }));
      })
      .catch((e) => message.error(e?.message || "Failed to load promotions"))
      .finally(() => setLoading(false));
  };

  const handleDelete = (id) => {
    promotionService.deletePromotion(id)
      .then(() => { message.success("Promotion deleted successfully"); list(); })
      .catch((err) => message.error(err?.message));
  };

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

  const tableProps = {
    bordered: true,
    loading,
    title: () => (
      <Search
        {...{
          qData,
          setQData,
          list,
        }}
      />
    ),
    size: "small",
    showHeader: true,
  };


  useEffect(() => { list(); }, [qData.page, qData.limit]);

  return (
    <Card
      bordered={false}
      size="small"
      title={
        <Space>
          <Button type="dashed" danger icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
            Back
          </Button>
          Promotion Management
        </Space>
      }
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={() => addModalRef.current.openForm()}>
          Create Promotion
        </Button>
      }
    >
      <Table  {...tableProps} bordered loading={loading} scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }} columns={tableColumns} dataSource={data}  pagination={{ position: ["none"], pageSize: qData.limit }} />
      <Pagination {...{ qData, setQData }} />

      <PromotionForm ref={addModalRef} list={list} />
    </Card>
  );
}

function Search({ qData, setQData, list }) {
  return (
    <Form
      onSubmitCapture={() => {
        qData.page = 1; // Reset page on search
        list();
      }}
    >
      <Row gutter={[12, 12]}>
        <Col span={6}>
          <Input
            placeholder="Search"
            value={qData.key}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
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

// ====================== FORM ======================
const PromotionForm = forwardRef(({ list }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [id, setId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [astrologersList, setAstrologersList] = useState([]);
  const [astrologerLoading, setAstrologerLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    openForm(record = null) {
      setOpen(true);
      setId(record?._id || null);
      loadAstrologers();

      setData(record ? {
        ...record,
        dateRange: [moment(record.startDate), moment(record.endDate)],
      } : {
        title: "",
        isActive: true,
        astrologers: [],
        services: [],
      });
    },
  }));

  const loadAstrologers = () => {
    setAstrologerLoading(true);
    servicesAstrologer
      .listAstrologer({
        includeAstrologerDetails: true,
        limit: 1000,
        role: 101,
        hasServiceRate: true,
        verificationStatus: 301,
      })
      .then((res) => {
        setAstrologersList(res?.data || []);
      })
      .catch(() => message.error("Failed to load astrologers"))
      .finally(() => setAstrologerLoading(false));
  };

  const handleSave = () => {
    if (!data.title || !data.dateRange) {
      return message.warning("Title and Promotion Period are required");
    }

    const payload = {
      title: data.title,
      astrologers: (data.astrologers || []).map(item =>
        typeof item === "object" ? item._id : item
      ),
      startDate: data.dateRange[0].toISOString(),
      endDate: data.dateRange[1].toISOString(),
      services: data.services || [],
      isActive: data.isActive !== false,
    };

    setLoading(true);
    const apiCall = id
      ? promotionService.updatePromotion(id, payload)
      : promotionService.createPromotion(payload);

    apiCall
      .then((res) => {
        message.success(res?.message || "Promotion saved successfully");
        setOpen(false);
        list();
      })
      .catch((err) => message.error(err?.message || "Failed to save"))
      .finally(() => setLoading(false));
  };

  return (
    <Modal
      title={id ? "Edit Promotion" : "Create Promotion"}
      open={open}
      width={950}
      onCancel={() => setOpen(false)}
      destroyOnClose
      footer={[
        <Button key="cancel" onClick={() => setOpen(false)}>Cancel</Button>,
        <Button key="save" type="primary" loading={loading} onClick={handleSave}>
          {id ? "Update" : "Create"}
        </Button>,
      ]}
    >
      <Spin spinning={loading}>
        <Form layout="vertical">
          <Row gutter={16}>
            <Col span={16}>
              <Form.Item label="Promotion Title" required>
                <Input
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  placeholder="e.g. Rakshabandhan Promotion"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Status">
                <Switch checked={data.isActive} onChange={(v) => setData({ ...data, isActive: v })} />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Promotion Period" required>
                <RangePicker
                  value={data.dateRange}
                  onChange={(d) => setData({ ...data, dateRange: d })}
                  showTime
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Select Astrologers (Multiple)">
                <Select
                  mode="multiple"
                  loading={astrologerLoading}
                  placeholder="Select astrologers"
                  value={
                    (data?.astrologers || []).length === astrologersList.length &&
                      astrologersList.length > 0
                      ? ["ALL", ...(data?.astrologers || []).map(item =>
                        typeof item === "object" ? item._id : item
                      )]
                      : (data?.astrologers || []).map(item =>
                        typeof item === "object" ? item._id : item
                      )
                  }
                  onChange={(val) => {
                    if (val.includes("ALL")) {
                      setData({
                        ...data,
                        astrologers: astrologersList.map(
                          (user) => user?.astrologerDetails?._id
                        ),
                      });
                    } else {
                      setData({
                        ...data,
                        astrologers: val,
                      });
                    }
                  }}
                  options={[
                    {
                      label: "🌟 All Astrologers",
                      value: "ALL",
                    },
                    ...astrologersList.map((user) => ({
                      label: user?.astrologerDetails?.display_name || user?.name || "Unnamed",
                      value: user?.astrologerDetails?._id,
                    })),
                  ]}
                  showSearch
                  filterOption={(input, option) =>
                    (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
                  }
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Services & Rates">
                <PromotionServicesTable
                  services={data.services || []}
                  onChange={(services) => setData({ ...data, services })}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});

// ====================== Services Table ======================
function PromotionServicesTable({ services, onChange }) {
  const handleChange = (index, field, value) => {
    const updated = [...services];
    updated[index][field] = value;
    onChange(updated);
  };

  return (
    <Table
      bordered
      size="small"
      dataSource={services}
      rowKey={(_, i) => i}
      columns={[
        {
          title: "Service",
          render: (_, rec, i) => (
            <Select
              value={rec.service_type}
              onChange={(v) => handleChange(i, "service_type", v)}
              options={[
                { label: "Chat", value: 400 },
                { label: "Call", value: 401 },
                { label: "Video", value: 402 },
              ]}
            />
          ),
        },
        {
          title: "Promo Rate",
          render: (_, rec, i) => (
            <Input
              type="number"
              value={rec.promotional_rate}
              onChange={(e) => handleChange(i, "promotional_rate", Number(e.target.value))}
            />
          ),
        },
        {
          title: "Promotional minutes",
          render: (_, rec, i) => (
            <Input
              type="number"
              min={0}
              value={rec.promotional_minutes}
              onChange={(e) => handleChange(i, "promotional_minutes", Number(e.target.value))}
            />
          ),
        },
        {
          title: "Commission (%)",
          render: (_, rec, i) => (
            <Input
              type="number"
              value={rec.commission_pct}
              onChange={(e) => handleChange(i, "commission_pct", Number(e.target.value))}
            />
          ),
        },
        {
          title: "",
          render: (_, __, i) => (
            <Button danger onClick={() => onChange(services.filter((_, idx) => idx !== i))}>
              Delete
            </Button>
          ),
        },
      ]}
      footer={() => (
        <Button
          type="dashed"
          block
          onClick={() =>
            onChange([
              ...services,
              {
                service_type: undefined,
                promotional_rate: "",
                promotional_minutes: "",
                commission_pct: "",
              },
            ])
          }
        >
          + Add Service
        </Button>
      )}
    />
  );
}