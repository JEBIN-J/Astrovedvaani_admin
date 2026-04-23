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
  Space,
  Tag,
  Modal,
  Select,
  Cascader,
  Descriptions,
  DatePicker,
  Input,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import servicesWithDraw from "../../../services/withDraw";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
// import UploadImage from '../../utils/UploadImage';
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";
const { SHOW_CHILD } = Cascader;
const { RangePicker } = DatePicker;

export default function AstroWithDrawRequest({astrologerId}) {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState([]);
  const [constants, setConstants] = useState({
    serviceStatus: util.constants()?.SERVICE?.STATUS || {},
  });
  const [qData, setQData] = useState({ page: 1, limit: 10, astrologerId: astrologerId || undefined });

  const addNewModalRef = useRef();
  const viewNewModalRef = useRef();

  const WITHDRAW_STATUS = [
    { label: "PENDING", value: constants?.serviceStatus?.PENDING },
    { label: "COMPLETED", value: constants?.serviceStatus?.COMPLETED },
    { label: "CANCELLED", value: constants?.serviceStatus?.CANCELLED },
  ];

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Astrologer Name",
      dataIndex: "astrologerName",
      render: (text, record) => record?.user?.name || "N/A",
    },
    {
      title: "Astrologer Display Name",

      render: (text, record) => record?.astrologer?.display_name || "N/A",
    },
    {
      title: "Amount of Request",
      dataIndex: "amount",
      render: (text, record) => `₹ ${record?.amount || 0}`,
    },
    {
      title: "Requested At",
      dataIndex: "requestedAt",
      render: (text, record) =>
        record?.requestedAt
          ? new Date(record?.requestedAt).toLocaleString()
          : "N/A",
    },
    {
      title: "Astrologer Mobile",
      dataIndex: "astrologerMobile",
      render: (text, record) => record?.user?.mobileNumber || "N/A",
    },
    {
      title: "Astrologer Email",
      dataIndex: "astrologerEmail",
      render: (text, record) => record?.user?.email || "N/A",
    },

    {
      title: "Status",
      render: (v, row) => {
        let statusLabel = "-";
        for (let key in constants?.serviceStatus) {
          if (constants?.serviceStatus[key] === row?.status) {
            statusLabel = key;
            break;
          }
        }
        return <Tag>{statusLabel || "-"}</Tag>;
      },
    },

    {
      title: "Action",
      dataIndex: "_id",
      width: 80,
      render: (v, row) => (
        <Space>
          {/* <Popconfirm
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
          </Popconfirm> */}
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => viewNewModalRef.current.openForm(row)}
          />
          {/* <Button
            disabled={
              data?.status === constants?.serviceStatus?.COMPLETED ||
              data?.status === constants?.serviceStatus?.CANCELLED
            }
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => addNewModalRef.current.openForm(row)}
          /> */}
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    servicesWithDraw
      .listWithDraw(qData)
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
    servicesWithDraw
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
    servicesWithDraw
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
    title: () => <Search {...{ qData, setQData, list, WITHDRAW_STATUS }} />,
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
          {/* <Button
            type="dashed"
            danger
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          >
            Back
          </Button> */}
          List of WithDraws
        </Space>
      }
      extra={
        <Row justify="end" gutter={12}>
          <Col>
            {selected.length > 0 && (
              <Popconfirm
                title="Are you sure to delete selected ?"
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
      <AddForm ref={addNewModalRef} {...{ list, WITHDRAW_STATUS, constants }} />
      <ViewModal ref={viewNewModalRef} {...{ constants }} />
    </Card>
  );
}

function Search({ qData, setQData, list, WITHDRAW_STATUS }) {
  return (
   <Form onSubmitCapture={() => {
      qData.page=1 // Reset page on search
      list();
    }}>
      <Row gutter={12}>
        <Col span={6}>
          <Input
            placeholder="Search"
            value={qData.key}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
          />
        </Col>
        {/* Payment Status Filter */}
        <Col span={6}>
          <Select
            placeholder="Filter by  Status"
            value={qData?.status || undefined}
            onChange={(value) => setQData({ ...qData, status: value })}
            style={{ width: "100%" }}
            allowClear
            options={WITHDRAW_STATUS || []}
          ></Select>
        </Col>

        {/* 📅 Date Range Filter */}
        <Col span={6}>
          <RangePicker
            style={{ width: "100%" }}
            value={
              qData?.startDate && qData?.endDate
                ? [dayjs(qData?.startDate), dayjs(qData?.endDate)]
                : null
            }
            onChange={(dates, dateStrings) =>
              setQData({
                ...qData,
                startDate: dateStrings?.[0] || null,
                endDate: dateStrings?.[1] || null,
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

const AddForm = forwardRef(({ list, WITHDRAW_STATUS, constants }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [ajxRequesting, setAjxRequesting] = useState(false);

  useImperativeHandle(ref, () => ({
    openForm(dt) {
      setOpen(true);
      setData(dt ? { status: dt?.status, _id: dt?._id, user: dt?.user } : {});
    },
  }));

  const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

  const saveAdd = () => {
    setAjxRequesting(true);
    servicesWithDraw
      .add(data)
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
    servicesWithDraw
      .updateWithDraw(data._id, data)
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
      //   saveAdd();
    }
  };
  return (
    <Modal
      title={
        data._id
          ? `Edit Withdraw Request of ${data?.user?.name}`
          : "Add WithDraw Request"
      }
      style={{ top: 20 }}
      open={open}
      onOk={save}
      okButtonProps={{ disabled: ajxRequesting }}
      onCancel={() => setOpen(false)}
      destroyOnClose
      maskClosable={false}
      width={500}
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
              <Form.Item label="Withdraw Status">
                <Select
                  // disabled={
                  //   data?.status === constants?.serviceStatus?.COMPLETED ||
                  //   data?.status === constants?.serviceStatus?.CANCELLED
                  // }
                  value={data?.status}
                  onChange={(value) => handleChange({ status: value })}
                  placeholder="Select Status"
                  options={WITHDRAW_STATUS || []}
                ></Select>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});

const ViewModal = forwardRef(({ list, constants }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});

  useImperativeHandle(ref, () => ({
    openForm(viewData) {
      setData(viewData);
      setOpen(true);
    },
  }));

  return (
    <Modal
      style={{ top: 20 }}
      title={
        data._id
          ? `Withdraw Request Details of ${data?.user?.name}`
          : "Withdraw Request  Details"
      }
      destroyOnClose
      maskClosable={false}
      open={open}
      footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      onCancel={() => setOpen(false)}
      width={1000}
    >
      {data?._id && (
        <Descriptions bordered column={2} size="middle">
          <Descriptions.Item label="Astrologer Name">
            {data?.user?.name}
          </Descriptions.Item>
          <Descriptions.Item label="Astrologer Display Name">
            {data?.astrologer?.display_name}
          </Descriptions.Item>
          <Descriptions.Item label="Astrologer Mobile">
            {data?.user?.mobileNumber}
          </Descriptions.Item>
          <Descriptions.Item label="Status">
            {Object.entries(constants?.serviceStatus || {}).find(
              ([key, val]) => val === data?.status
            )?.[0] || "-"}
          </Descriptions.Item>
          <Descriptions.Item label="Astrologer Email" span={1}>
            {data?.user?.email}
          </Descriptions.Item>
          <Descriptions.Item label="IFSC Code" span={1}>
            {data?.astrologer?.ifsc}
          </Descriptions.Item>
          <Descriptions.Item label=" Bank Account Number" span={1}>
            {data?.astrologer?.bank_account_number}
          </Descriptions.Item>
          <Descriptions.Item label="Wallet Balance">
            ₹ {data?.wallet?.balance ?? 0}
          </Descriptions.Item>
          <Descriptions.Item label="Requested Amount">
            ₹ {data?.amount}
          </Descriptions.Item>
          <Descriptions.Item label="Requested At">
            {new Date(data?.requestedAt).toLocaleString()}
          </Descriptions.Item>
        </Descriptions>
      )}
    </Modal>
  );
});
