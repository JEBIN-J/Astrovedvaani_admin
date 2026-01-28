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
  Drawer,
  Tag,
  Modal,
  Select,
  Switch,
  Cascader,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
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
import servicesSessionSetting from "../../../services/sessionSetting";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";
 
import UploadImage from "../../../utils/UploadImage";
const { SHOW_CHILD } = Cascader;

export default function SessionSetting() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 10 });

  const addNewModalRef = useRef();

  const columns = [
    {
      title: "Free Session",
      dataIndex: "enableFreeSession",
      render: (v, row) =>
        row.enableFreeSession ? (
          <Tag color="green">Enabled</Tag>
        ) : (
          <Tag color="red">Disabled</Tag>
        ),
    },
    {
      title: "Free Minutes",
      dataIndex: "freeSessionMinutes",
    },
    {
      title: "Buffer (sec)",
      dataIndex: "bufferInSeconds",
    },
    {
      title: "Max Free/User",
      dataIndex: "maxFreeSessionsPerUser",
    },
    // {
    //   title: "Usage Interval (sec)",
    //    width: 200,
    //   dataIndex: "freeSessionUsageInterval",
    // },
   
    {
      title: "Notes",
      width: 200,
      dataIndex: "notes",
    },
    {
      title: "Active",
      width: 80,
      dataIndex: "isActive",
      render: (isActive, record) => (
        <div>
          {record.isActive ? (
            <Tag color="green">Yes</Tag>
          ) : (
            <Tag color="red">No</Tag>
          )}
        </div>
      ),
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
            icon={<EditOutlined />}
            onClick={() => addNewModalRef.current.openForm(row)}
          />
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    servicesSessionSetting
      .listSessionSetting(qData)
      .then((res) => {
        setData(res?.data);
        // setQData({
        //   ...qData,
        //   limit: res?.pagination?.pageSize,
        //   page: res?.pagination?.currentPage,
        //   total: res?.pagination?.totalItems,
        // });
      })
      .catch(() => {
        message.error("Failed to fetch data");
      })
      .finally(() => setLoading(false));
  }

  const deleteData = (id) => {
    servicesSessionSetting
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
    servicesSessionSetting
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
    size: "small",
    showHeader: true,
    // footer: () => <Pagination {...{ qData, setQData }} />,
  };

  //   function buildCategoryTree(data) {
  //     const map = {};
  //     const roots = [];

  //     data.forEach((item) => {
  //       map[item._id] = {
  //         label: item?.name,
  //         value: item?._id,
  //         children: [],
  //       };
  //     });

  //     data.forEach((item) => {
  //       if (item?.parent_category) {
  //         map[item?.parent_category]?.children.push(map[item._id]);
  //       } else {
  //         roots.push(map[item._id]);
  //       }
  //     });

  //     // Remove empty children arrays
  //     function clean(node) {
  //       if (!node.children?.length) {
  //         delete node.children;
  //       } else {
  //         node.children?.forEach(clean);
  //       }
  //     }

  //     roots.forEach(clean);
  //     return roots;
  //   }

  //   useEffect(() => {

  //     servicesCategory.listCategory().then((res) => {
  //       console.log("Category Data:", res?.data);

  //       const treeData = buildCategoryTree(res?.data);
  //       console.log("Category Tree:", treeData);

  //       setCategory(treeData || []);
  //     });
  //   }, [qData.page, qData.limit]);

  useEffect(() => {
    list();
  }, []);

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
          Session Settings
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
            {!data?._id && (
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => addNewModalRef.current.openForm()}
              >
                Add New
              </Button>
            )}
          </Col>
        </Row>
      }
    >
      <Table
        {...tableProps}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data && data._id ? [data] : []} // wrap object in array
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
      />
      <AddForm ref={addNewModalRef} {...{ list }} />
    </Card>
  );
}

const AddForm = forwardRef(({ list }, ref) => {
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
    servicesSessionSetting
      .addSessionSetting(data)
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
    servicesSessionSetting
      .updateSessionSetting(data._id, data)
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
      title={data._id ? "Edit Session Setting" : "Add Session Setting"}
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
              <Form.Item label="Enable Free Session">
                <Switch
                  checked={data?.enableFreeSession}
                  onChange={(checked) =>
                    handleChange({ enableFreeSession: checked })
                  }
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Free Session Duration (Minutes)">
                <Input
                  type="number"
                  value={data?.freeSessionMinutes}
                  onChange={(e) =>
                    handleChange({
                      freeSessionMinutes: Number(
                        util.handleInteger(e.target.value)
                      ),
                    })
                  }
                  placeholder="Enter minutes (e.g., 2)"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Buffer Time (Seconds)">
                <Input
                  type="number"
                  value={data?.bufferInSeconds}
                  onChange={(e) =>
                    handleChange({
                      bufferInSeconds: Number(
                        util.handleInteger(e.target.value)
                      ),
                    })
                  }
                  placeholder="Enter buffer in seconds (e.g., 30)"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Max Free Sessions Per User">
                <Input
                  type="number"
                  value={data?.maxFreeSessionsPerUser}
                  onChange={(e) =>
                    handleChange({
                      maxFreeSessionsPerUser: Number(
                        util.handleInteger(e.target.value)
                      ),
                    })
                  }
                  placeholder="Enter max free sessions (e.g., 1)"
                />
              </Form.Item>
            </Col>

            {/* <Col span={12}>
              <Form.Item label="Free Session Usage Interval (Seconds)">
                <Input
                  type="number"
                  value={data?.freeSessionUsageInterval}
                  onChange={(e) =>
                    handleChange({
                      freeSessionUsageInterval: Number(
                        util.handleInteger(e.target.value)
                      ),
                    })
                  }
                  placeholder="Enter interval in seconds (e.g., 7400)"
                />
              </Form.Item>
            </Col> */}

            <Col span={24}>
              <Form.Item label="Notes">
                <Input.TextArea
                  value={data?.notes}
                  onChange={(e) => handleChange({ notes: e.target.value })}
                  placeholder="Enter notes (e.g., Default session setting)"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Is Active">
                <Switch
                  checked={data?.isActive}
                  onChange={(checked) => handleChange({ isActive: checked })}
                />
              </Form.Item>
            </Col>

            {/* <Col span={24}>
              <Form.Item label="Upload Cover Image">
                <UploadImage
                  value={data?.imageUrl ? data?.imageUrl : []}
                  count={3}
                  onChange={(v) =>{ 
                    console.log("Image URL:", v?.[0]);
                    handleChange({ imageUrl: v })}}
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
