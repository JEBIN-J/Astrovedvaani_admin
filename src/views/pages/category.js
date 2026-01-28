/* eslint-disable react-hooks/exhaustive-deps */
import {
  Table,
  Button,
  Form,
  Row,
  Col,
  Popconfirm,
  Modal,
  Spin,
  Typography,
  Select,
  Input,
  Tag,
  Image,
  Switch,
  message,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  LoadingOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import Pagination from "../components/Pagination";
import service from "../../services/category";
import { AntdMsg } from "../../utils/Antd";
import UploadImage from "../../utils/UploadImage";
import dayjs from "dayjs";
import util from "../../utils/util";

export default function Category({ parentId }) {
  const roles = util.getRoles();
  const [ar, setAr] = useState({
    view: util.hasAccess([roles.SUPER_ADMIN, roles.ADMIN, roles.VENDOR]),
    add: util.hasAccess([roles.SUPER_ADMIN, roles.ADMIN]),
    edit: util.hasAccess([roles.SUPER_ADMIN, roles.ADMIN]),
    delete: util.hasAccess([roles.SUPER_ADMIN, roles.ADMIN]),
  });
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 2, parent: parentId });
  const addNewModalRef = useRef();
  const addSubNewModalRef = useRef();

  const columns = [
    {
      title: "S.No",
      width: 40,
      render: (v, row, i) => <b>{i + 1}</b>,
    },
    // {
    //   title: "Image",
    //   dataIndex: "image_url",
    //   width: 100,
    //   render: (v) =>
    //     v ? <Image src={v} height={60} style={{ objectFit: "cover" }} /> : "-",
    // },
    {
      title: "Date",
      dataIndex: "createdAt",
      width: 150,
      render: (v) => (v ? dayjs(v).format("DD MMM YYYY") : "-"),
    },
    {
      title: "Name",
      dataIndex: "name",
      width: 200,
    },
    {
      title: "Order",
      dataIndex: "display_order",
      width: 80,
    },
    {
      title: "Featured",
      dataIndex: "is_featured",
      width: 80,
      render: (v) => (v ? <Tag color="gold">Yes</Tag> : <Tag>No</Tag>),
    },
    {
      title: "Active",
      dataIndex: "is_active",
      render: (isActive, record) => (
        <Switch
          disabled={!ar.edit}
          checked={record?.is_active}
          onChange={() => activeHandler(record._id)}
          checkedChildren="Active"
          unCheckedChildren="Inactive"
        />
      ),
    },
    // {
    //   title: "Sub-Menu",
    //   width: 100,
    //   render: (v, row) => (
    //     <Button
    //       disabled={!ar.add}
    //       size="small"
    //       onClick={() => addSubNewModalRef.current.openForm(row)}
    //     >
    //       SubMenu
    //     </Button>
    //   ),
    // },
    {
      title: "Action",
      dataIndex: "_id",
      width: 80,
      render: (v, row) => (
        <>
          <Popconfirm
            title="Are you sure to delete this?"
            onConfirm={() => deleteData(row._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              disabled={!ar.delete}
              type="primary"
              size="small"
              danger
              icon={<DeleteOutlined />}
            />
          </Popconfirm>
          &nbsp;
          <Button
            disabled={!ar.edit}
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => addNewModalRef.current.openForm(row)}
          />
        </>
      ),
    },
  ];

  function list() {
    setLoading(true);
    service
      .listCategory({ ...qData })
      .then((res) => {
        setData(res.data?.map((v) => ({ ...v, key: v._id })));
        setQData((prev) => ({
          ...prev,
          limit: res?.pagination.pageSize,
          page: res?.pagination.currentPage,
          total: res?.pagination.totalItems,
        }));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  const deleteData = (ids) => {
    service
      .delete(ids)
      .then((res) => {
        AntdMsg(res.message);
        list();
        setSelected([]);
      })
      .catch((err) => {
        AntdMsg(err.message, "error");
      });
  };

  const activeHandler = (id) => {
    setLoading(true);
    service
      .toggleCategory(id)
      .then((res) => {
        list();
        message.success("successfully updated");

        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const tableProps = {
    bordered: true,
    loading,
    size: "small",
    title: () => (
      <Search
        {...{ addNewModalRef, selected, deleteData, qData, setQData, list, ar }}
      />
    ),
    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
    rowSelection: {
      onChange: (selectedRowKeys) => setSelected(selectedRowKeys),
    },
    tableLayout: undefined,
  };

  useEffect(() => {
    if (ar.view) {
      list();
    }
  }, [qData.page, qData.limit]);

  return (
    <>
      {!parentId && (
        <Typography.Title level={5} style={{ marginTop: 0 }}>
          List of Categories
        </Typography.Title>
      )}
      <Table
        {...tableProps}
        pagination={false}
        columns={columns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
      />
      <AddForm ref={addNewModalRef} {...{ list, parentId, ar }} />
      <NewForm ref={addSubNewModalRef} />
    </>
  );
}

function Search({
  addNewModalRef,
  selected,
  deleteData,
  qData,
  setQData,
  list,
  ar,
}) {
  const onChange = (v, key) => {
    const newQ = { ...qData, [key]: v };
    if (v === undefined || v === "") delete newQ[key];
    setQData(newQ);
  };

  return (
    <Form onSubmitCapture={list} className="search-form">
      <Row gutter={[12, 12]}>
        <Col xs={24} sm={12} md={6} lg={4}>
          <Form.Item style={{ marginBottom: 0 }}>
            <Input
              placeholder="Search by name"
              defaultValue={qData.key}
              onChange={(e) => onChange(e.target.value, "search")}
              allowClear
            />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={6} lg={4}>
          <Select
            placeholder="Filter by Status"
            value={qData?.active ?? undefined} // nullish coalescing
            onChange={(value) => setQData({ ...qData, active: value })}
            style={{ width: "100%" }}
            allowClear
            options={[
              { label: "Active", value: true },
              { label: "Inactive", value: false },
            ]}
          />
        </Col>
        <Col xs={24} sm={12} md={4} lg={2}>
          <Form.Item style={{ marginBottom: 0 }}>
            <Button type="primary" htmlType="submit">
              Search
            </Button>
          </Form.Item>
        </Col>
        <Col xs={24} sm={12} md={8} lg={14} style={{ textAlign: "right" }}>
          <Form.Item style={{ marginBottom: 0, float: "right" }}>
            <Button
              disabled={!ar.add}
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => addNewModalRef.current.openForm()}
            >
              Add New
            </Button>
          </Form.Item>
          {selected.length > 0 && (
            <Popconfirm
              title="Delete selected?"
              onConfirm={() => deleteData(selected)}
            >
              <Button
                disabled={!ar.delete}
                type="primary"
                danger
                style={{ float: "right" }}
                icon={<DeleteOutlined />}
              >
                Delete Selected
              </Button>
            </Popconfirm>
          )}
        </Col>
      </Row>
    </Form>
  );
}

const AddForm = forwardRef((props, ref) => {
  const { list, parentId, ar } = props;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(
        dt
          ? dt
          : { parent_category: parentId, is_active: true, is_featured: false }
      );
    },
  }));

  console.log("AddForm data:", data);

  const saveAdd = () => {
    setAjxRequesting(true);
    service
      .addCategory(data)
      .then((res) => {
        AntdMsg(res.message);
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
    service
      .updateCategory(data._id, data)
      .then((res) => {
        AntdMsg(res.message);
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
      if (ar.edit) saveEdit();
    } else {
      if (ar.add) saveAdd();
    }
  };

  useEffect(() => {
    if (!data._id && parentId && open) {
      handleChange({ parent_category: parentId });
    }
  }, [parentId, open]);

  return (
    <Modal
      title={`${data._id ? "Edit" : "Add"} Category`}
      style={{ top: 20 }}
      open={open}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={800}
      footer={[
        <Button key="cancel" onClick={() => setOpen(false)}>
          Cancel
        </Button>,
        <Button
          key="save"
          type="primary"
          onClick={save}
          loading={ajxRequesting}
        >
          Save
        </Button>,
      ]}
    >
      <Spin
        spinning={ajxRequesting}
        indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}
      >
        <Form layout="vertical">
          <Row gutter={[12, 12]}>
            <Col span={12}>
              <Form.Item label="Name" required>
                <Input
                  value={data?.name}
                  onChange={(e) => handleChange({ name: e.target.value })}
                  placeholder="Category Name"
                />
              </Form.Item>
            </Col>
            {/* <Col span={12}>
              <Form.Item label="Upload Cover Image" required
               extra={
                    <span style={{ fontSize: '12px', color: '#888' }}>
                    Recommended: size 400×242px (max 5 MB) for good design standards.
                  </span>
                }
              >
                <UploadImage
                  value={data?.image_url ? [{ url: data?.image_url }] : []} // wrap single value in array
                  count={1} // single file only
                  requiredWidth={400}
                  requiredHeight={242}
                  onChange={(v) =>
                    handleChange({
                      image_url: v?.[0]?.url || "", // store only first file's URL
                    })
                  }
                  listType="picture-card"
                />
              </Form.Item>
            </Col> */}

            {/* <Col span={12}>
              <Form.Item label="Image URL">
                <Input
                  value={data?.image_url}
                  onChange={(e) => handleChange({ image_url: e.target.value })}
                  placeholder="https://..."
                />
              </Form.Item>
            </Col> */}
            <Col span={12}>
              <Form.Item label="Display Order">
                <Input
                  type="number"
                  value={data?.display_order}
                  onChange={(e) =>
                    handleChange({ display_order: Number(e.target.value) })
                  }
                  placeholder="1"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Featured">
                <Select
                  value={data?.is_featured}
                  onChange={(v) => handleChange({ is_featured: v })}
                >
                  <Select.Option value={true}>Yes</Select.Option>
                  <Select.Option value={false}>No</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Status">
                <Select
                  value={data?.is_active}
                  onChange={(v) => handleChange({ is_active: v })}
                >
                  <Select.Option value={true}>Active</Select.Option>
                  <Select.Option value={false}>Inactive</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Description">
                <Input.TextArea
                  rows={3}
                  value={data?.description}
                  onChange={(e) =>
                    handleChange({ description: e.target.value })
                  }
                  placeholder="Description..."
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="SEO Title">
                <Input
                  value={data?.seo_title}
                  onChange={(e) => handleChange({ seo_title: e.target.value })}
                  placeholder="SEO Title"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="SEO Description">
                <Input.TextArea
                  rows={2}
                  value={data?.seo_description}
                  onChange={(e) =>
                    handleChange({ seo_description: e.target.value })
                  }
                  placeholder="SEO Description"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="SEO Keywords">
                <Input
                  value={data?.seo_keywords}
                  onChange={(e) =>
                    handleChange({ seo_keywords: e.target.value })
                  }
                  placeholder="keyword1, keyword2"
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});

const NewForm = forwardRef((props, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData({ ...dt });
    },
  }));

  return (
    <Modal
      title={
        <span>
          Subcategories of <span style={{ color: "red" }}>{data.name}</span>
        </span>
      }
      style={{ top: 20 }}
      open={open}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={1200}
      footer={null}
    >
      <Category parentId={data._id} />
    </Modal>
  );
});
