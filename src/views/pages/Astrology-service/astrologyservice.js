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
  Modal,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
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
import AstrologyService from "../../../services/astrology-service"; // ← your service file
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import UploadImage from "../../../utils/UploadImage";
import dayjs from "dayjs";
import TinyMce from "../../../utils/TinyMce";

const ASTROLOGY_CATEGORIES = {
  1000: "Relationship",
  1001: "Vedic",
  1002: "Zodiac",
  1003: "Nakshatra",
  1004: "Muhurat",
  1005: "Palmistry",
  1006: "Planet",
  1007: "Numerology",
  1008: "Remedies",
  1009: "Tarot",
};

export default function AstrologyServices() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qData, setQData] = useState({ page: 1, limit: 10 });
  const addNewModalRef = useRef();

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) =>
        index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Title",
      dataIndex: "title",
    },
    {
      title: "Category",
      render: (v, row) =>
        ASTROLOGY_CATEGORIES[row?.category] || row?.category || "—",
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      render: (v) => (v ? dayjs(v).format("DD MMM YYYY") : "—"),
    },
    {
      title: "Thumbnail",
      render: (v, row) => (
        <Image
          width={60}
          src={row?.thumbnailImage || "/images/no-image.png"}
          alt="Thumbnail"
          style={{ objectFit: "cover", borderRadius: 4 }}
        />
      ),
    },
    {
      title: "Action",
      dataIndex: "_id",
      width: 80,
      render: (v, row) => (
        <Space>
          <Popconfirm
            title="Are you sure to delete this service?"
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
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    AstrologyService.listAstrologyServices(qData)
      .then((res) => {
        const items = res?.data || [];
        setData(items.map((v) => ({ ...v, key: v._id })));

        setQData((prev) => ({
          ...prev,
          limit: res?.pagination?.pageSize || prev.limit,
          page: res?.pagination?.currentPage || prev.page,
          total: res?.pagination?.totalItems || 0,
        }));
      })
      .catch(() => {
        message.error("Failed to load astrology services");
      })
      .finally(() => setLoading(false));
  }

  const deleteData = (id) => {
    AstrologyService.deleteAstrologyService(id)
      .then((res) => {
        message.success(res?.message || "Deleted successfully");
        list();
      })
      .catch((err) => {
        message.error(err?.message || "Delete failed");
      });
  };

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: true }));
  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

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
          Astrology Services
        </Space>
      }
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => addNewModalRef.current.openForm()}
        >
          Add New Service
        </Button>
      }
    >
      <Table
        bordered
        loading={loading}
        title={() => <SearchBar {...{ qData, setQData, list }} />}
        size="small"
        columns={tableColumns}
        dataSource={data}
        scroll={{ y: "calc(100vh - 340px)", x: "1000px" }}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        footer={() => <Pagination {...{ qData, setQData }} />}
      />

      <AddEditForm ref={addNewModalRef} reloadList={list} />
    </Card>
  );
}

function SearchBar({ qData, setQData, list }) {
  return (
    <Form
      onFinish={() => {
        setQData((prev) => ({ ...prev, page: 1 }));
        list();
      }}
    >
      <Row gutter={[12, 12]} align="middle">
        <Col span={6}>
          <Input
            placeholder="Search by title..."
            value={qData.search}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
          />
        </Col>
        <Col>
          <Button type="primary" htmlType="submit">
            Search
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

const AddEditForm = forwardRef(({ reloadList }, ref) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useImperativeHandle(ref, () => ({
    openForm(record = {}) {
      setFormData(record._id ? { ...record } : {});
      setOpen(true);
    },
  }));

  const handleChange = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const save = () => {
    if (!formData.title?.trim()) return message.error("Title is required");
    if (!formData.content?.trim()) return message.error("Content is required");
    if (!formData.category) return message.error("Category is required");

    setSubmitting(true);

    const payload = {
      title: formData.title.trim(),
      content: formData.content.trim(),
      category: Number(formData.category),
      thumbnailImage: formData.thumbnailImage || undefined,
      // slug & excerpt are generated in backend
    };

    const promise = formData._id
      ? AstrologyService.updateAstrologyService(formData._id, payload)
      : AstrologyService.addAstrologyService(payload);

    promise
      .then((res) => {
        message.success(res?.message || (formData._id ? "Updated" : "Created"));
        setOpen(false);
        reloadList();
      })
      .catch((err) => {
        message.error(err?.message || "Operation failed");
      })
      .finally(() => setSubmitting(false));
  };

  const title = formData._id
    ? "Edit Astrology Service"
    : "Add New Astrology Service";

  return (
    <Modal
      title={title}
      open={open}
      onOk={save}
      okButtonProps={{ disabled: submitting, loading: submitting }}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={1000}
    >
      <Spin spinning={submitting}>
        <Form layout="vertical">
          <Row gutter={20}>
            <Col span={12}>
              <Form.Item label="Title" required>
                <Input
                  value={formData.title || ""}
                  onChange={(e) => handleChange({ title: e.target.value })}
                  placeholder="e.g. Tarot Reading: Guidance Through Symbolic Cards"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Category" required>
                <select
                  value={formData.category || ""}
                  onChange={(e) => handleChange({ category: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "8px",
                    borderRadius: "6px",
                    border: "1px solid #d9d9d9",
                  }}
                >
                  <option value="">Select category</option>
                  {Object.entries(ASTROLOGY_CATEGORIES).map(
                    ([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ),
                  )}
                </select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Thumbnail Image">
                <UploadImage
                  value={
                    formData.thumbnailImage
                      ? [{ url: formData.thumbnailImage }]
                      : []
                  }
                  count={1}
                  listType="picture-card"
                  onChange={(files) =>
                    handleChange({ thumbnailImage: files?.[0]?.url || "" })
                  }
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Content" required>
                {/* <TinyMce
                  value={formData.content || ""}
                  onChange={(html) => handleChange({ content: html })}
                /> */}
                <TinyMce
                  value={formData?.content}
                  onChange={(v) => {
                    formData.content = v;
                  }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});
