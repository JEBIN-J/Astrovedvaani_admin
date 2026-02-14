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
import servicesSpecializtion from "../../../services/specializtion";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import { AntdMsg } from "../../../utils/Antd";
import util from "../../../utils/util";

export default function Specialization() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 10, search: "" });

  const constants = {
    specialization: util.constants()?.SPECIALIZATION?.RELATED_TO || {},
  };

  const addNewModalRef = useRef();

  const columns = [
    {
      title: "S.No",
      render: (_, __, index) => index + 1,
      width: 60,
    },
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Type",
      dataIndex: "related_to",
      render: (val) => {
        const key =
          Object.entries(constants.specialization).find(
            ([, v]) => v === val
          )?.[0] || "-";
        return key.replace(/_/g, " ");
      },
    },
    {
      title: "Active",
      dataIndex: "isActive",
      render: (v) => (
        <Tag color={v ? "green" : "red"}>{v ? "Yes" : "No"}</Tag>
      ),
    },
    {
      title: "Action",
      width: 100,
      fixed: "right",
      render: (_, row) => (
        <Space>
          <Popconfirm
            title="Delete this specialization?"
            onConfirm={() => deleteData(row._id)}
          >
            <Button danger size="small" icon={<DeleteOutlined />} />
          </Popconfirm>

          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => addNewModalRef.current.openForm(row)}
          />
        </Space>
      ),
    },
  ];

  const list = () => {
    setLoading(true);
    servicesSpecializtion
      .listSpecialization(qData)
      .then((res) => {
        setData(res?.data?.map((v) => ({ ...v, key: v._id })) || []);
        setQData((prev) => ({
          ...prev,
          page: res?.pagination?.currentPage || prev.page,
          limit: res?.pagination?.pageSize || prev.limit,
          total: res?.pagination?.totalItems || 0,
        }));
      })
      .catch(() => message.error("Failed to fetch data"))
      .finally(() => setLoading(false));
  };

  const deleteData = (id) => {
    servicesSpecializtion
      .delete(id)
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => message.error(err?.message));
  };

  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

  return (
    <Card
      size="small"
      title={
        <Space>
          <Button
            danger
            type="dashed"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
          List of Specializations
        </Space>
      }
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => addNewModalRef.current.openForm()}
        >
          Add New
        </Button>
      }
    >
      <Table
        bordered
        loading={loading}
        columns={columns}
        dataSource={data}
        pagination={false}
        title={() => (
          <Search qData={qData} setQData={setQData} list={list} />
        )}
        footer={() => <Pagination qData={qData} setQData={setQData} />}
        scroll={{ y: "calc(100vh - 340px)" }}
      />

      <AddForm
        ref={addNewModalRef}
        list={list}
        constants={constants}
      />
    </Card>
  );
}


function Search({ qData, setQData, list }) {
  return (
    <Form
      onFinish={() => {
        setQData((prev) => ({ ...prev, page: 1 }));
        list();
      }}
    >
      <Row gutter={12}>
        <Col span={6}>
          <Input
            placeholder="Search"
            value={qData.search}
            onChange={(e) =>
              setQData({ ...qData, search: e.target.value })
            }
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


const AddForm = forwardRef(({ list, constants }, ref) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    openForm(row) {
      setData(row ? { ...row } : {});
      setOpen(true);
    },
  }));

  const save = () => {

    setLoading(true);
    const api = data._id
      ? servicesSpecializtion.updateSpecialization(data._id, data)
      : servicesSpecializtion.addSpecialization(data);

    api
      .then((res) => {
        AntdMsg(res.message);
        list();
        setOpen(false);
      })
      .catch((err) => AntdMsg(err.message, "error"))
      .finally(() => setLoading(false));
  };

  return (
    <Modal
      open={open}
      title={data._id ? "Edit Specialization" : "Add Specialization"}
      onCancel={() => setOpen(false)}
      onOk={save}
      confirmLoading={loading}
      destroyOnClose
      width={500}
    >
      <Spin spinning={loading}>
        <Form layout="vertical">
          <Form.Item label="Specialization Type" required>
            <Select
              placeholder="Select type"
              value={data.related_to}
              onChange={(v) =>
                setData((prev) => ({ ...prev, related_to: v }))
              }
            >
              {Object.entries(constants.specialization).map(
                ([key, val]) => (
                  <Select.Option key={val} value={val}>
                    {key.replace(/_/g, " ")}
                  </Select.Option>
                )
              )}
            </Select>
          </Form.Item>

          <Form.Item label="Name">
            <Input
              value={data.name}
              onChange={(e) =>
                setData((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </Form.Item>

          <Form.Item label="Is Active">
            <Select
              value={data.isActive}
              onChange={(v) =>
                setData((prev) => ({ ...prev, isActive: v }))
              }
            >
              <Select.Option value={true}>Yes</Select.Option>
              <Select.Option value={false}>No</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
});
