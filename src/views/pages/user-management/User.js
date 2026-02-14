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
import servicesUser from "../../../services/user";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../utils/util";
import dayjs from "dayjs";
import UserDetail from ".";

export default function User() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [UserConstants, setUserConstants] = useState({
    role: util.constants()?.USER?.ROLE?.USER || null,
  });

  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    role: UserConstants?.role,
  });

  const addNewModalRef = useRef();
  const userViewModal = useRef();

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1,
    },
    {
      title: "Name",
      dataIndex: "name",
      render: (name) => name || "Not Specified",
    },

    {
      title: "Profile Image",
      dataIndex: "profilePicture",
      width: 80,
      align: "center",
      render: (profilePicture) => (
        <Image
          width={40}
          height={40}
          src={profilePicture || "/loyaslastrologo.jpg"}
          fallback="/loyaslastrologo.jpg"
          alt="Profile"
          style={{
            objectFit: "cover",
            borderRadius: "50%",
            border: "2px solid #f0f0f0",
          }}
          preview={false}
        />
      ),
    },
    {
      title: "Mobile Number",
      dataIndex: "mobileNumber",
      render: (mobile) => mobile || "Not Specified",
    },

    {
      title: "CreatedAt",
      dataIndex: "createdAt",
      render: (v) => (v ? dayjs(v)?.format("DD MMM YYYY") : "-"),
    },
    {
      title: "Email",
      dataIndex: "email",
      render: (email) => email || "Not Specified",
    },
    {
      title: "Block",
      dataIndex: "isBlock",
      render: (isBlock, record) => (
        <Switch
          checked={record?.isBlock}
          onChange={() => blockHandler(record._id)}
          checkedChildren="Yes"
          unCheckedChildren="No"
        />
      ),
    },
    {
      title: "Alerts",
      dataIndex: "alert",
      align: "center",
      width: 90,
      render: (alert) => {
        const count = alert ?? 0; // handles null & undefined

        return count > 0 ? (
          <Tag color="red">{count}</Tag>
        ) : (
          <Tag color="default">0</Tag>
        );
      },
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
            icon={<EyeOutlined />}
            onClick={() => userViewModal.current.openForm(row)}
          />
        </Space>
      ),
    },
  ];

  function list() {
    setLoading(true);
    servicesUser
      .listUser(qData)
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
    setLoading(true);
    servicesUser
      .delete({ userId: id })
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      })
      .finally(() => setLoading(false));
  };

  const activeHandler = (id) => {
    setLoading(true);
    servicesUser
      .userToggle(id)
      .then((res) => {
        list();
        message.success(res?.message);

        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      })
      .finally(() => setLoading(false));
  };

  const blockHandler = (id) => {
    setLoading(true);
    servicesUser
      .userBlock(id)
      .then((res) => {
        list();
        message.success(res?.message);

        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      })
      .finally(() => setLoading(false));
  };

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

  const tableProps = {
    bordered: true,
    loading,
    size: "small",
    title: () => <Search {...{ qData, setQData, list }} />,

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
          List of Users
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
      {/* <AddForm ref={addNewModalRef} list={list} /> */}
      <ViewUserModal ref={userViewModal} />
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
      <Row gutter={12}>
        <Col span={6}>
          <Input
            placeholder="Search  "
            value={qData?.search}
            onChange={(e) => setQData({ ...qData, search: e.target.value })}
            allowClear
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

// const AddForm = forwardRef(({ list }, ref) => {
//   const [open, setOpen] = useState(false);
//   const [data, setData] = useState({});
//   const [ajxRequesting, setAjxRequesting] = useState(false);

//   useImperativeHandle(ref, () => ({
//     openForm(dt) {
//       setOpen(true);
//       setData(dt ? { ...dt } : {});
//     },
//   }));

//   const save = () => {
//     setAjxRequesting(true);
//     servicesUser
//       .save(data)
//       .then((res) => {
//         message.success(res.message);
//         setOpen(false);
//         list();
//       })
//       .catch((err) => {
//         message.error(err.message);
//       })
//       .finally(() => setAjxRequesting(false));
//   };

//   return (
//     <Modal
//       title={data._id ? "Edit User" : "Add User"}
//       style={{ top: 20 }}
//       open={open}
//       onOk={save}
//       okButtonProps={{ disabled: ajxRequesting }}
//       onCancel={() => setOpen(false)}
//       destroyOnClose
//       maskClosable={false}
//       width={500}
//       footer={[
//         <Button key="cancel" onClick={() => setOpen(false)}>
//           Cancel
//         </Button>,
//         // <Button key="save" type="primary" onClick={save}>
//         //   Save
//         // </Button>,
//       ]}
//     >
//       <Spin spinning={ajxRequesting}>
//         <Form layout="vertical">
//           <Row gutter={20} style={{ marginTop: 20 }}>
//             <Col span={12}>
//               <Form.Item label="Name" required>
//                 <Input
//                   disabled
//                   value={data?.name}
//                   // onChange={(e) =>
//                   //   handleChange({ name: e.target.value })
//                   // }
//                   placeholder="Name"
//                   rows={4}
//                 />
//               </Form.Item>
//             </Col>

//             <Col span={12}>
//               <Form.Item label="Phone" required>
//                 <Input
//                   disabled
//                   value={data?.mobileNumber}
//                   // onChange={(e) =>
//                   //   handleChange({ name: e.target.value })
//                   // }
//                   placeholder="A high-precision wireless mouse with ergonomic design."
//                   rows={4}
//                 />
//               </Form.Item>
//             </Col>
//             {/* <Form.Item label="Upload Cover Image" required>
//                                 <UploadImage
//                                     value={data.image ? [data.image] : []}
//                                     count={1}
//                                     onChange={(v) => {
//                                         setData({ ...data, image: v?.[0] });
//                                     }}
//                                     listType="picture-card"
//                                 />
//                             </Form.Item> */}
//           </Row>
//         </Form>
//       </Spin>
//     </Modal>
//   );
// });

const ViewUserModal = forwardRef((props, ref) => {
  const {} = props;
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
      title={data?.name || "User Details"}
      destroyOnClose
      maskClosable={false}
      open={open}
      footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      onCancel={() => setOpen(false)}
      width={1500}
    >
      <UserDetail {...{ data }} />
    </Modal>
  );
});
