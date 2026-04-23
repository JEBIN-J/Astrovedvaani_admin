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
  Switch,
  Cascader,
  Select,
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
import servicesVrat from "../../../services/tradition";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import TinyMce from "../../../utils/TinyMce";
// import UploadImage from '../../utils/UploadImage';
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";
import UploadImage from "../../../utils/UploadImage";
const { SHOW_CHILD } = Cascader;

export default function Vrat() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState([]);
  const [constants, setConstants] = useState(
    util.constants()?.TRADITION?.TYPE || {}
  );
  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    type: constants?.VRAT,
  });

  const addNewModalRef = useRef();

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Name",
      dataIndex: "name",
    },

    {
      title: "Paksha",
      dataIndex: "paksha",
    },
    {
      title: "Tithi",
      dataIndex: "tithi",
    },
    {
      title: "Date",
      dataIndex: "date",
      render: (date) =>
        date ? new Date(date).toLocaleDateString("en-IN") : "-",
    },
    {
      title: "Image",
      // width: 80,
      render: (v, row) => (
        <Image
          width={40}
          //   height={40}
          src={row?.image_url || "/images/no-image.png"}
          alt="Pooja Image"
          style={{ objectFit: "contain" }}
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
    servicesVrat
      .listTradition(qData)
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
    servicesVrat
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
    servicesVrat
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
          List of Vrats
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
      <AddForm ref={addNewModalRef} {...{ list, constants }} />
    </Card>
  );
}

function Search({ qData, setQData, list }) {
  return (
    <Form onSubmitCapture={() => {
      qData.page=1 // Reset page on search
      list();
    }} >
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

const AddForm = forwardRef(({ list, constants }, ref) => {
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
    servicesVrat
      .addTradition(data)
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
    servicesVrat
      .updateTradition(data._id, data)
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
      saveAdd();
    }
  };

  return (
    <Modal
      title={data._id ? "Edit Vrat" : "Add Vrat"}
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
            <Col span={12}>
              <Form.Item label="Type" required>
                <Select
                  value={data?.type}
                  onChange={(value) => setData({ ...data, type: value })}
                >
                  <Select.Option value={constants?.VRAT}>Vrat</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Name">
                <Input
                  value={data?.name}
                  onChange={(e) => handleChange({ name: e.target.value })}
                  placeholder="Name"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Paksha">
                <Select
                  value={data?.paksha}
                  onChange={(value) => handleChange({ paksha: value })}
                  placeholder="Select Paksha"
                  allowClear
                >
                  {[
                    "Shukla Paksha",
                    "Krishna Paksha",
                  ].map((paksha) => (
                    <Select.Option key={paksha} value={paksha}>
                      {paksha}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Tithi">
                <Select
                  value={data?.tithi}
                  onChange={(value) => handleChange({ tithi: value })}
                  placeholder="Select Tithi"
                  allowClear
                >
                  {[
                    "Pratipada",
                    "Dwitiya",
                    "Tritiya",
                    "Chaturthi",
                    "Panchami",
                    "Shashthi",
                    "Saptami",
                    "Ashtami",
                    "Navami",
                    "Dashami",
                    "Ekadashi",
                    "Dwadashi",
                    "Trayodashi",
                    "Chaturdashi",
                    "Purnima",
                    "Amavasya",
                  ].map((tithi) => (
                    <Select.Option key={tithi} value={tithi}>
                      {tithi}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            {/* <Col span={12}>
              <Form.Item label="Tithi">
                <Select
                  value={data?.tithi}
                  onChange={(value) => handleChange({ tithi: value })}
                  placeholder="Select Tithi"
                  allowClear
                >
                  {[
                    "Pratipada",
                    "Dwitiya",
                    "Tritiya",
                    "Chaturthi",
                    "Panchami",
                    "Shashthi",
                    "Saptami",
                    "Ashtami",
                    "Navami",
                    "Dashami",
                    "Ekadashi",
                    "Dwadashi",
                    "Trayodashi",
                    "Chaturdashi",
                    "Purnima",
                    "Amavasya",
                  ].map((tithi) => (
                    <Select.Option key={tithi} value={tithi}>
                      {tithi}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col> */}
            <Col span={12}>
              <Form.Item label="Date">
                <DatePicker
                  showTime
                  value={data?.date ? dayjs(data.date) : null}
                  onChange={(value) =>
                    handleChange({
                      date: value ? value.toISOString() : null,
                    })
                  }
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Upload Thumbnail Image"
              extra={
                  <span style={{ fontSize: "12px", color: "#888" }}>
                    Recommended:size 155×132px (max 5 MB) for good design
                    standards.
                  </span>
                }
              >
                <UploadImage
                  value={data?.image_url ? [{ url: data?.image_url }] : []} // wrap single value in array
                  count={1} // single file only
                  requiredWidth={155}
                  requiredHeight={132}
                  onChange={(v) =>
                    handleChange({
                      image_url: v?.[0]?.url || "", // store only first file's URL
                    })
                  }
                  listType="picture-card"
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Sort Description">
                <Input.TextArea
                  value={data?.description}
                  onChange={(e) =>
                    handleChange({ description: e.target.value })
                  }
                  placeholder="Short description about this festival"
                  rows={4}
                />
              </Form.Item>
            </Col>

            {/* <Col span={24}>
              <Form.Item label="Description" required>
                <TinyMce
                  value={data?.description}
                  onChange={(v) => {
                    data.description = v;
                  }}
                />
              </Form.Item>
            </Col> */}

            {/* <Col span={24}>
              <Form.Item label="Upload Cover Image">
                <UploadImage
                  value={(data?.image_urls || []).map((url) => ({ url }))}
                  count={7}
                  onChange={(v) =>
                    handleChange({
                      image_urls: v.map((img) => img.url),
                    })
                  }
                  listType="picture-card"
                />
              </Form.Item>
            </Col> */}
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
});
