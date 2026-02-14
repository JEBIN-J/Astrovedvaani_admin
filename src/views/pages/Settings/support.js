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
  Cascader,
  Select,
  Tooltip,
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
import servicesSupport from "../../../services/support";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";

import UploadImage from "../../../utils/UploadImage";
const { SHOW_CHILD } = Cascader;

export default function Support() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 10 });
  const [constants, setConstants] = useState(
    util.constants()?.SUPPORT || {}
  );
  const STATUS = [
    { label: "CLOSED", value: constants?.TICKET_STATUS?.CLOSED },
    { label: "IN PROGRESS", value: constants?.TICKET_STATUS?.IN_PROGRESS },
    { label: "OPEN", value: constants?.TICKET_STATUS?.OPEN },
    { label: "RESOLVED", value: constants?.TICKET_STATUS?.RESOLVED },

  ];
  const addNewModalRef = useRef();

  const columns = [
    {
      title: "S.No",
      width: 60,
      render: (_, __, index) => index + 1,
    },
    {
      title: "Subject",
      dataIndex: "subject",

    },

    {
      title: "Description",
      dataIndex: "description",
      render: (_, row) => {
        const text = row?.description || "";
        const displayText = text.length > 5 ? text.slice(0, 5) + "..." : text;

        return (
          <Tooltip title={text}>
            <span>{displayText}</span>
          </Tooltip>
        );
      },
    },

    {
      title: "Category",
      dataIndex: "category",

      render: (text, record) => {
        return (
          Object.entries(constants?.CATEGORY || {}).find(
            ([key, val]) => val === record?.category
          )?.[0] || "-"
        );
      },
    },

    // {
    //   title: "Priority",
    //   dataIndex: "priority",
    //   key: "priority",
    //   render: (val) => {
    //     const map = {
    //       1601: { label: "Low", color: "green" },
    //       1602: { label: "Medium", color: "orange" },
    //       1603: { label: "High", color: "red" },
    //     };
    //     return <Tag color={map[val]?.color}>{map[val]?.label || val}</Tag>;
    //   },
    // },

    {
      title: "Status",
      dataIndex: "status",

      render: (text, record) => {
        return (
          Object.entries(constants?.TICKET_STATUS || {}).find(
            ([key, val]) => val === record?.status
          )?.[0] || "-"
        );
      },
    },

    {
      title: "Raised By",
      dataIndex: "raisedBy",
      key: "raisedBy",
      render: (raisedBy) => raisedBy?.name || "-",
    },

    // {
    //   title: "Assigned To",
    //   dataIndex: "assigned_to",
    //   key: "assigned_to",
    //   render: (val) => val?.name || <Tag color="red">Unassigned</Tag>,
    // },

    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => new Date(date).toLocaleString(),
    },

    // {
    //   title: "Last Message",
    //   dataIndex: "last_message_at",
    //   key: "last_message_at",
    //   render: (date) =>
    //     date ? new Date(date).toLocaleString() : "-",
    // },

    {
      title: "Action",
      dataIndex: "_id",
      width: 80,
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
    servicesSupport
      .listSupport(qData)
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
    servicesSupport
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
    servicesSupport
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
      <Search
        {...{
          qData,
          setQData,
          list,
          STATUS,
        }}
      />
    ),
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
          List of Tickets
        </Space>
      }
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
      />
      <AddForm ref={addNewModalRef} {...{ list, STATUS }} />
    </Card>
  );
}

function Search({
  qData,
  setQData,
  list,
  STATUS

}) {
  return (
    <Form onSubmitCapture={() => {
      qData.page = 1; // Reset page on search // Reset page on search
      list();
    }}>
      <Row gutter={[12, 12]}>
        {/* <Col span={6}>
          <Input
            placeholder="Search"
            value={qData.key}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
          />
        </Col> */}
        <Col span={6}>
          <Select
            placeholder="Filter by  Status"
            value={qData?.status || undefined}
            onChange={(value) => setQData({ ...qData, status: value })}
            style={{ width: "100%" }}
            allowClear
            options={STATUS || []}
          ></Select>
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


const AddForm = forwardRef(({ list, STATUS }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);


  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(dt ? { _id:dt?._id, status:dt?.status,description:dt?.description } : {});
    },
  }));

  const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

  const saveAdd = () => {
    setAjxRequesting(true);
    servicesSupport
      .addPooja(data)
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
    servicesSupport
      .updateSupport(data._id, data)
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
      saveEdit();
    } else {
      // saveAdd();
    }
  };

  return (
    <Modal
      title={"Edit Ticket"}
      style={{ top: 20 }}
      open={open}
      onOk={save}
      okButtonProps={{ disabled: ajxRequesting }}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={400}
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
            <Col span={24}>
              <Form.Item label=" Status" required>
                <Select
                  style={{ width: "100%" }}
                  value={data?.status}
                  placeholder="Select status"
                  onChange={(value) =>
                    setData((prev) => ({
                      ...prev,
                      status: value,
                    }))
                  }
                  options={STATUS}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Description">
                <Input.TextArea
                  value={data?.description}
                  
                  disabled
                  rows={3}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});
