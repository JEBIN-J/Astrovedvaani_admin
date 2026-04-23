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
  Tag
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import serviceCoupon from "../../services/coupon";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
import { AntdMsg } from "../../utils/Antd";
import dayjs from "dayjs";
import util from "../../utils/util";

export default function Coupon() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 2, role: 100 });

  const addNewModalRef = useRef();

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Code",
      dataIndex: "code",
    },
    {
      title: "Description",
      dataIndex: "description",
    },
    {
      title: "Discount Type",
      dataIndex: "discount_type",
    },
    {
      title: "Discount Value",
      dataIndex: "discount_value",
    },
    {
      title: "Minimum Cart Value",
      dataIndex: "min_cart_value",
    },
    {
      title: "Valid From",
      dataIndex: "valid_from",
      render: (v) => (v ? dayjs(v).format("YYYY-MM-DD") : ""),
    },
    {
      title: "Valid To",
      dataIndex: "valid_until",
      render: (v) => (v ? dayjs(v).format("YYYY-MM-DD") : ""),
    },
    {
      title: "Active",
      dataIndex: "is_active",
      render: (isActive, record) => (
        <Tag color={isActive ? "green" : "red"}>{isActive ? "Yes" : "No"}</Tag>
      ),
    },
    {
      title: "Action",
      dataIndex: "_id",
      width: 100,
      render: (v, row) => (
        <Space>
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
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    serviceCoupon
      .listCoupon(qData)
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

  const deleteData = (ids) => {
    serviceCoupon
      .delete(ids)
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      });
  };

  const activeHandler = (data) => {
    serviceCoupon
      ?.updateCoupon(data?._id, { is_active: data?.is_active })
      .then((res) => {
        message.success(res?.message || "Status updated successfully");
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
    footer: () => <Pagination {...{ qData, setQData }} />,
    // rowSelection: {
    //   onChange: (selectedRowKeys) => setSelected(selectedRowKeys),
    // },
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
          List of Coupons
        </Space>
      }
      extra={
        <Row justify="end" gutter={12}>
          {/* <Col>
            {selected.length > 0 && (
              <Popconfirm
                title="Are you sure to delete selected?"
                onConfirm={() => deleteData(selected)}
                okText="Yes"
                cancelText="No"
              >
                <Button type="primary" danger icon={<DeleteOutlined />}>
                  Delete Selected
                </Button>
              </Popconfirm>
            )}
          </Col> */}
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => addNewModalRef.current.openForm()}
            >
              Add New
            </Button>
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
      />
      <AddForm ref={addNewModalRef} {...{ list }} />
    </Card>
  );
}

function Search({ qData, setQData, list }) {
  return (
   <Form onSubmitCapture={() => {
      qData.page=1 // Reset page on search
      list();
    }}>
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

const AddForm = forwardRef(({ list, category, productConstants }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(dt ? { ...dt } : {});
    },
  }));

  const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

  const saveAdd = () => {
    setAjxRequesting(true);
    serviceCoupon
      .addCoupon(data)
      .then((res) => {
        
        AntdMsg("Coupon added successfully");
        list();
        setOpen(false);
      })
      .catch((err) => {
        AntdMsg(err.message, "error");
      })
      .finally(() => setAjxRequesting(false));
  };

  const saveEdit = () => {
    setAjxRequesting(true);
    serviceCoupon
      .updateCoupon(data?._id, data)
      .then((res) => {
        AntdMsg("Coupon updated successfully");
        list();
        setOpen(false);
      })
      .catch((err) => {
        AntdMsg(err?.message, "error");
      })
      .finally(() => setAjxRequesting(false));
  };

  const save = () => {
    if (data?._id) {
      saveEdit();
    } else {
      saveAdd();
    }
  };

  return (
    <Modal
      title={data?._id ? "Edit Coupon" : "Add Coupon"}
      style={{ top: 20 }}
      open={open}
      onOk={save}
      okButtonProps={{ disabled: ajxRequesting }}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={1000}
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
            <Col span={12}>
              <Form.Item label="Name" required>
                <Input
                  value={data?.code}
                  onChange={(e) => handleChange({ code: e.target.value })}
                  placeholder="FARD40"
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label={"Min Cart Value"} required>
                <Input
                  value={data?.min_cart_value}
                  onChange={(e) =>
                    handleChange({ min_cart_value:Number(util.handleInteger(e.target.value)) })
                  }
                  placeholder="Please enter min cart value"
                />
              </Form.Item>
            </Col>

            <Col span={4}>
              <Form.Item
                label="Is Active"
                required
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Switch
                  checked={data?.is_active}
                  onChange={(checked) => handleChange({ is_active: checked })}
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label="Discount Type" required>
                <Select
                  style={{ width: "100%" }}
                  value={data?.discount_type}
                  onChange={(value) => handleChange({ discount_type: value })}
                  placeholder="Choose Disount Type"
                  options={["Percentage"].map((val) => ({
                    label: val,
                    value: String(val).toLocaleLowerCase(),
                  }))}
                  notFoundContent="No discount type available"
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label={"Discount Value"} required>
                <Input
                  value={data?.discount_value}
                  onChange={(e) =>
                    handleChange({ discount_value: Number(util.handleInteger(e.target.value)) })
                  }
                  placeholder="Please enter discount value"
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label={"Usage Limit"} required>
                <Input
                  value={data?.usage_limit}
                  onChange={(e) =>
                    handleChange({ usage_limit: Number(util.handleInteger(e.target.value)) })
                  }
                  placeholder="Please enter usage limit"
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label={"Per User Limit"}>
                <Input
                  value={data?.per_user_limit}
                  onChange={(e) =>
                    handleChange({ per_user_limit: Number(util.handleInteger(e.target.value)) })
                  }
                  placeholder="Please enter per user limit"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Valid Period" required>
                <DatePicker.RangePicker
                  style={{ width: "100%" }}
                  value={[
                    data?.valid_from ? dayjs(data?.valid_from) : null,
                    data?.valid_until ? dayjs(data?.valid_until) : null,
                  ]}
                  onChange={(dates, dateStrings) => {
                    handleChange({
                      valid_from: dateStrings[0] || "",
                      valid_until: dateStrings[1] || "",
                    });
                  }}
                  format={"YYYY-MM-DD"}
                  placeholder={["Start Date", "End Date"]}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Description" required>
                <Input.TextArea
                  value={data?.description}
                  onChange={(e) =>
                    handleChange({ description: e.target.value })
                  }
                  placeholder="A high-precision wireless mouse with ergonomic design."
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