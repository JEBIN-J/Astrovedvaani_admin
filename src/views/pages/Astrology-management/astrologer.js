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
  Tooltip,
} from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import UploadImage from "../../../utils/UploadImage";
import servicesAstrologer from "../../../services/astrologer";
import servicesLanguage from "../../../services/language";
import servicesSpecializtion from "../../../services/specializtion";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../utils/util";
import { Tabs } from "antd";
import CalendarAvailability from "./CalendarAvailability";

import AstrologerDetail from ".";

const { TabPane } = Tabs;

export default function Astrologer() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [languageList, setLanguageList] = useState([]);
  const [specializationList, setSpecializationList] = useState([]);
  const [astrologerConstants, setAstrologerConstants] = useState({
    role: util.constants()?.USER?.ROLE?.ASTROLOGER || null,
    serviceType: util.constants()?.SERVICE?.TYPE || {},
    varificationStatus: util.constants()?.USER?.VERIFICATION_STATUS || {},
    gender: util.constants()?.USER?.GENDER || {},
  });

  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    role: astrologerConstants?.role,
    includeAstrologerDetails: true,
  });

  const addNewModalRef = useRef();
  const userViewModal = useRef();

  const VARIFICATION_STATUS = [
    {
      label: "PENDING",
      value: astrologerConstants?.varificationStatus?.PENDING,
    },
    {
      label: "APPROVED",
      value: astrologerConstants?.varificationStatus?.APPROVED,
    },
    {
      label: "REJECTED",
      value: astrologerConstants?.varificationStatus?.REJECTED,
    },
    {
      label: "UNDER_REVIEW",
      value: astrologerConstants?.varificationStatus?.UNDER_REVIEW,
    },
  ];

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
      title: "Display Name",
      render: (row) => (
        <span>{row?.astrologerDetails?.display_name || "Not specified"}</span>
      ),
    },
    {
      title: "Mobile Number",
      dataIndex: "mobileNumber",
    },

    // {
    //   title: "Rating",
    //   dataIndex: "rating",
    // },

    {
      title: "Experience",
      width: 100,
      render: (row) => (
        <span>
          {row?.astrologerDetails?.experience_years || "Not specified"}
        </span>
      ),
    },

    // {
    //   title: "Languages",
    //   render: (row) => {
    //     const langs = row?.astrologerDetails?.languages_spoken || [];
    //     const text = langs.length ? langs.join(", ") : "Not specified";
    //     const displayText = text.length > 5 ? text.slice(0, 5) + "..." : text;

    //     return (
    //       <Tooltip title={text}>
    //         <span>{displayText}</span>
    //       </Tooltip>
    //     );
    //   },
    // },
    {
      title: "Specification",
      render: (row) => {
        const specs = row?.astrologerDetails?.specializations || [];
        const text = specs?.length ? specs?.join(", ") : "Not specified";
        const displayText = text?.length > 5 ? text?.slice(0, 5) + "..." : text;

        return (
          <Tooltip title={text}>
            <span>{displayText}</span>
          </Tooltip>
        );
      },
    },

    {
      title: "Is Online",
      width: 80,
      render: (row) =>
        row?.astrologerDetails?.is_online ? (
          <Tag color="green">Yes</Tag>
        ) : (
          <Tag color="red">No</Tag>
        ),
    },
    {
      title: "Block",
      dataIndex: "isBlock",
      render: (isBlock, row) => (
        <Switch
          checked={isBlock}
          onChange={() => blockHandler(row?._id)}
          checkedChildren="Yes"
          unCheckedChildren="No"
        />
      ),
    },
    {
      title: "Current Month Earnings",
      render: (v, row) => `₹${Number(row?.currentMonthEarning || 0).toLocaleString("en-IN") || 0}`
    },
    {
      title: "Verification Status",
      render: (text, record) => {
        const statusValue = record?.astrologerDetails?.verificationStatus;
        const statusKey = Object.entries(
          astrologerConstants?.varificationStatus || {},
        ).find(([key, val]) => val === statusValue)?.[0];

        return statusKey ? (
          <Tag
            color={
              statusKey === "APPROVED"
                ? "green"
                : statusKey === "REJECTED"
                  ? "red"
                  : statusKey === "PENDING"
                    ? "orange"
                    : statusKey === "UNDER_REVIEW"
                      ? "blue"
                      : "default"
            }
          >
            {statusKey}
          </Tag>
        ) : (
          "-"
        );
      },
    },
    {
      title: "Action",
      dataIndex: "_id",
      width: 110,
      render: (v, row) => (
        <Space>
          <Popconfirm
            title="Are you sure to delete this?"
            onConfirm={() => deleteData(row?._id)}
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
    servicesAstrologer
      .listAstrologer(qData)
      .then((res) => {
        setData(res?.data?.map((v) => ({ ...v, key: v._id })));
        setQData({
          ...qData,
          limit: res?.pagination?.pageSize,
          page: res?.pagination?.currentPage,
          total: res?.pagination?.totalItems,
        });
      })
      .catch((e) => {
        message.error(e?.message||"");
      })
      .finally(() => setLoading(false));
  }

  const deleteData = (id) => {
    setLoading(true);
    servicesAstrologer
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
    servicesAstrologer
      .userToggle(id)
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => {
        message.error(err?.message);
      });
  };

  const blockHandler = (id) => {
    setLoading(true);
    servicesAstrologer
      .userBlock(id)
      .then((res) => {
        message.success(res?.message);
        list();
        setSelected([]);
      })
      .catch((err) => message.error(err?.message))
      .finally(() => setLoading(false));
  };

  const tableColumns = columns.map((item) => ({ ...item, ellipsis: false }));

  tableColumns[0].fixed = true;
  tableColumns[tableColumns.length - 1].fixed = "right";

  const tableProps = {
    bordered: true,
    loading,
    size: "small",
    title: () => (
      <Search {...{ qData, setQData, list, VARIFICATION_STATUS }} />
    ),
    showHeader: true,
    footer: () => <Pagination {...{ qData, setQData }} />,
  };

  useEffect(() => {
    list();
  }, [
    qData.page,
    qData.limit,
    qData.verificationStatus,
    qData.isBlock,
    qData.isOnline,
  ]);

  useEffect(() => {
    servicesLanguage
      .listLanguage()
      .then((res) => {
        setLanguageList(res?.data || []);
      })
      .catch(() => {
        message.error("Failed to fetch languages");
      });

    servicesSpecializtion
      .listSpecialization()
      .then((res) => {
        setSpecializationList(res?.data || []);
      })
      .catch(() => {
        message.error("Failed to fetch specializations");
      });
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
          List of Astrologers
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
      <AddForm
        ref={addNewModalRef}
        {...{
          list,
          astrologerConstants,
          VARIFICATION_STATUS,
          languageList,
          specializationList,
        }}
      />
      <ViewUserModal ref={userViewModal} />
    </Card>
  );
}

function Search({ qData, setQData, list, VARIFICATION_STATUS }) {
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

        <Col span={6}>
          <Select
            allowClear
            placeholder="Filter by Status"
            style={{ width: "100%" }}
            value={qData?.verificationStatus}
            onChange={(value) =>
              setQData({ ...qData, page: 1, verificationStatus: value })
            }
            options={(VARIFICATION_STATUS || []).map((item) => ({
              label: item.label,
              value: item.value,
            }))}
          />
        </Col>
        {/* <Col span={6}>
          <Select
            allowClear
            placeholder="Filter by Block Status"
            style={{ width: "100%" }}
            value={qData?.isBlock}
            onChange={(value) =>
              setQData({ ...qData, page: 1, isBlock: value })
            }
            options={[
              { label: "Blocked", value: true },
              { label: "Unblocked", value: false },
            ]}
          />
        </Col> */}
        <Col span={6}>
          <Select
            allowClear
            placeholder="Filter by Online Status"
            style={{ width: "100%" }}
            value={qData?.is_online}
            onChange={(value) =>
              setQData({ ...qData, page: 1, is_online: value })
            }
            options={[
              { label: "Online", value: true },
              { label: "Offline", value: false },
            ]}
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

const AddForm = forwardRef(
  (
    {
      list,
      astrologerConstants,
      VARIFICATION_STATUS,
      languageList,
      specializationList,
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [activeTab, setActiveTab] = useState("0");
    const [id, setId] = useState(null);
    const [ajxRequesting, setAjxRequesting] = useState(false);
    const [basicDetail, setBasicDetail] = useState({});

    const GENDER_OPTIONS = [
      { label: "Male", value: astrologerConstants?.gender?.MALE },
      { label: "Female", value: astrologerConstants?.gender?.FEMALE },
      { label: "Other", value: astrologerConstants?.gender?.OTHER },
    ];

    useImperativeHandle(ref, () => ({
      openForm(dt) {
        setOpen(true);
        const hasId = dt?._id;
        setId(hasId || null);
        setActiveTab(hasId ? "1" : "0");
        setData(
          dt
            ? {
                ...dt?.astrologerDetails,
                gender: dt?.gender,
                isBlock: dt?.isBlock,
              }
            : { role: astrologerConstants?.role },
        );

        setBasicDetail(dt ? { ...dt } : { role: astrologerConstants?.role });
      },
    }));

    const handleCreate = () => {
      if (!data.name || !data.mobileNumber || !data.email || !data.role) {
        return message.warning("Please fill all required fields.");
      }

      setAjxRequesting(true);
      servicesAstrologer
        .addAstrologer(data)
        .then((res) => {
          message.success(res.message || "Astrologer created");

          const newId = res?.userId;
          setId(newId);
          setData({ ...data, _id: newId });
          setActiveTab("1");
          list();
        })
        .catch((err) => message.error(err.message))
        .finally(() => setAjxRequesting(false));
    };

    const handleUpdate = () => {
      if (!data?.display_name) {
        return message.warning("Please fill display name.");
      }
      setAjxRequesting(true);
      servicesAstrologer
        .completeAstrologerProfile({ userId: id }, data)
        .then((res) => {
          message.success(res.message || "Profile updated");
          setOpen(false);
          list();
        })
        .catch((err) => message.error(err.message))
        .finally(() => setAjxRequesting(false));
    };

    const save = () => {
      if (!id) {
        handleCreate();
      } else {
        handleUpdate();
      }
    };

    const isLocked = !id;

    return (
      <Modal
        title={id ? "Edit Astrologer" : "Add Astrologer"}
        open={open}
        style={{ top: 20 }}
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
            loading={ajxRequesting}
            onClick={save}
          >
            {id ? "Save" : "Create"}
          </Button>,
        ]}
      >
        <Spin spinning={ajxRequesting}>
          <Form layout="vertical">
            <Tabs activeKey={activeTab} onChange={setActiveTab} type="card">
              {/* 🔹 Tab 0: Create Basic Astrologer */}
              <Tabs.TabPane tab="Create Astrologer" key="0">
                <Row gutter={20}>
                  <Col span={24}>
                    <Form.Item label="Name" required>
                      <Input
                        disabled={id ? true : false}
                        value={data?.name || basicDetail?.name}
                        onChange={(e) =>
                          setData({ ...data, name: e.target.value })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item label="Mobile Number" required>
                      <Input
                        disabled={id ? true : false}
                        value={data?.mobileNumber || basicDetail?.mobileNumber}
                        onChange={(e) =>
                          setData({
                            ...data,
                            mobileNumber: util.handleInteger(e.target.value),
                          })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item label="Email" required>
                      <Input
                        disabled={id ? true : false}
                        type="email"
                        value={data?.email || basicDetail?.email}
                        onChange={(e) =>
                          setData({ ...data, email: e.target.value })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item label="Role" required>
                      <Select
                        disabled={id ? true : false}
                        value={data?.role || basicDetail?.role}
                        onChange={(value) => setData({ ...data, role: value })}
                      >
                        <Select.Option value={astrologerConstants?.role}>
                          Astrologer
                        </Select.Option>
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
              </Tabs.TabPane>

              {/* 🔹 Tab 1: Basic Details */}
              <Tabs.TabPane tab="Basic Details" key="1" disabled={isLocked}>
                <Row gutter={20}>
                  <Col span={24}>
                    <Form.Item label="Bio">
                      <Input.TextArea
                        value={data?.bio}
                        onChange={(e) =>
                          setData({ ...data, bio: e.target.value })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Display Name">
                      <Input
                        value={data?.display_name}
                        onChange={(e) =>
                          setData({ ...data, display_name: e.target.value })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Gender" required>
                      <Select
                        placeholder="Select gender"
                        value={data?.gender}
                        onChange={(value) =>
                          setData({ ...data, gender: value })
                        }
                        options={(GENDER_OPTIONS || []).map((cat) => ({
                          label: cat.label,
                          value: cat.value,
                        }))}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label="Upload Big Image"
                      required
                      extra={
                        <span style={{ fontSize: "12px", color: "#888" }}>
                          Recommended: size 310px × 192px (max 5 MB) for good
                          design standards.
                        </span>
                      }
                    >
                      <UploadImage
                        value={
                          data?.profilePicture
                            ? [{ url: data?.profilePicture }]
                            : []
                        } // wrap single value in array
                        count={1} // single file only
                        requiredWidth={310}
                        requiredHeight={192}
                        onChange={(v) =>
                          setData({
                            ...data,
                            profilePicture: v?.[0]?.url || "", // store only first file's URL
                          })
                        }
                        listType="picture-card"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label="Upload Small Image"
                      required
                      extra={
                        <span style={{ fontSize: "12px", color: "#888" }}>
                          Recommended: size 128×128px (max 5 MB) for good design
                          standards.
                        </span>
                      }
                    >
                      <UploadImage
                        value={
                          data?.smallProfilePicture
                            ? [{ url: data?.smallProfilePicture }]
                            : []
                        } // wrap single value in array
                        count={1} // single file only
                        requiredWidth={128}
                        requiredHeight={128}
                        onChange={(v) =>
                          setData({
                            ...data,
                            smallProfilePicture: v?.[0]?.url || "", // store only first file's URL
                          })
                        }
                        listType="picture-card"
                      />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item label="Verification Status" required>
                      <Select
                        style={{ width: "100%" }}
                        value={data?.verificationStatus}
                        onChange={(value) =>
                          setData({ ...data, verificationStatus: value })
                        }
                        placeholder=""
                        options={(VARIFICATION_STATUS || []).map((cat) => ({
                          label: cat.label,
                          value: cat.value,
                        }))}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Choose Specialization" required>
                      <Select
                        mode="multiple"
                        style={{ width: "100%" }}
                        value={data?.specializations}
                        onChange={(value) =>
                          setData({ ...data, specializations: value })
                        }
                        placeholder="Choose specialization"
                        options={(specializationList || []).map((spec) => ({
                          label: spec?.name,
                          value: spec?.name || spec?.name,
                        }))}
                        notFoundContent="No specialization found"
                      />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item label="Choose Language" required>
                      <Select
                        mode="multiple"
                        style={{ width: "100%" }}
                        value={data?.languages_spoken}
                        onChange={(value) =>
                          setData({ ...data, languages_spoken: value })
                        }
                        placeholder="Choose language"
                        options={(languageList || []).map((lang) => ({
                          label: lang?.name,
                          value: lang?.name || lang?.name,
                        }))}
                        notFoundContent="No language found"
                      />
                    </Form.Item>
                  </Col>

                  <Col span={24}>
                    <Form.Item label="Experience (Years)">
                      <Input
                        value={data?.experience_years}
                        onChange={(e) =>
                          setData({
                            ...data,
                            experience_years: util.handleInteger(
                              e.target.value,
                            ),
                          })
                        }
                      />
                    </Form.Item>
                  </Col>

                  <Col span={12}>
                    <Form.Item label="Password">
                      <Input.Password
                        placeholder="Password"
                        autoComplete="new-password"
                        value={data?.password}
                        onChange={(e) =>
                          setData({ ...data, password: e.target.value })
                        }
                      />
                    </Form.Item>
                  </Col>

                  <Col span={24}>
                    <Form.Item label="Is Online" valuePropName="checked">
                      <Switch
                        checked={data?.is_online}
                        onChange={(checked) =>
                          setData({ ...data, is_online: checked })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item label="Block Astrologer" valuePropName="checked">
                      <Switch
                        checked={data?.isBlock}
                        onChange={(checked) =>
                          setData({ ...data, isBlock: checked })
                        }
                        checkedChildren="Blocked"
                        unCheckedChildren="Unblocked"
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Tabs.TabPane>

              {/* 🔹 Tab 2: Calendar Availability */}
              <Tabs.TabPane
                tab="Calendar Availability"
                key="2"
                disabled={isLocked}
              >
                <Form.Item label="Calendar">
                  <CalendarAvailability
                    value={data?.calendar_availability || {}}
                    onChange={(val) =>
                      setData({ ...data, calendar_availability: val })
                    }
                  />
                </Form.Item>
              </Tabs.TabPane>

              {/* 🔹 Tab 3: Services */}
              <Tabs.TabPane tab="Services" key="3" disabled={isLocked}>
                <Form.Item label="Services">
                  {!data?.services || data?.services.length === 0 ? (
                    <Button
                      type="dashed"
                      block
                      icon={<PlusOutlined />}
                      onClick={() =>
                        setData({
                          ...data,
                          services: [
                            {
                              service_type: undefined,
                              rate: "",
                              commission_pct: "",
                            },
                          ],
                        })
                      }
                    >
                      Add Service
                    </Button>
                  ) : (
                    <VariantService
                      {...{ astrologerConstants }}
                      variantDetails={data?.services}
                      parentKay="services"
                      handleChange={(val) =>
                        setData({ ...data, services: val })
                      }
                    />
                  )}
                </Form.Item>
              </Tabs.TabPane>

              {/* 🔹 Tab 4: Other Details */}
              <Tabs.TabPane tab="Other Details" key="4" disabled={isLocked}>
                <h3>KYC Details</h3>
                <Row gutter={20}>
                  <Col span={12}>
                    <Form.Item label="Document Type">
                      <Input
                        value={data?.kyc_details?.document_type}
                        onChange={(e) =>
                          setData({
                            ...data,
                            kyc_details: {
                              ...data?.kyc_details,
                              document_type: e.target.value,
                            },
                          })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Document Number">
                      <Input
                        value={data?.kyc_details?.document_number}
                        onChange={(e) =>
                          setData({
                            ...data,
                            kyc_details: {
                              ...data?.kyc_details,
                              document_number: e.target.value,
                            },
                          })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label="Kyc Details Verified"
                      valuePropName="checked"
                    >
                      <Switch
                        checked={data?.kyc_details?.verified}
                        onChange={(checked) =>
                          setData({
                            ...data,
                            kyc_details: {
                              ...data?.kyc_details,
                              verified: checked,
                            },
                          })
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="Bank Account Number">
                      <Input
                        value={
                          data?.bank_account_number ||
                          basicDetail?.bank_account_number ||
                          ""
                        }
                        maxLength={18} // ← Add this
                        placeholder="Enter bank account number"
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, ""); // Only allow digits
                          setData({
                            ...data,
                            bank_account_number: value,
                          });
                        }}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item label="IFSC Code">
                      <Input
                        value={data?.ifsc || basicDetail?.ifsc}
                        onChange={(e) =>
                          setData({
                            ...data,
                            ifsc: e.target.value,
                          })
                        }
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Tabs.TabPane>
            </Tabs>
          </Form>
        </Spin>
      </Modal>
    );
  },
);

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
      title="Astrologer Details"
      destroyOnClose
      maskClosable={false}
      open={open}
      footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      onCancel={() => setOpen(false)}
      width={1500}
    >
      <AstrologerDetail {...{ data }} />
    </Modal>
  );
});

function VariantService({
  variantDetails: data,
  parentKay,
  handleChange,
  astrologerConstants,
}) {
  const SERVICE_OPTIONS = [
    { label: "Chat", value: astrologerConstants?.serviceType?.CHAT },
    { label: "Call", value: astrologerConstants?.serviceType?.CALL },
    { label: "Video", value: astrologerConstants?.serviceType?.VIDEO },
    { label: "Palmistry", value: astrologerConstants?.serviceType?.PALMISTRY },
    { label: "Report", value: astrologerConstants?.serviceType?.REPORT },
    { label: "Pooja", value: astrologerConstants?.serviceType?.POOJA },
  ];

  const handleFieldChange = (value, fieldName, index) => {
    const newData = data.map((item, i) => {
      if (i === index) {
        return { ...item, [fieldName]: value };
      }
      return item;
    });
    handleChange(newData, parentKay);
  };

  const handleAddRow = () => {
    if (data.length < 6) {
      handleChange(
        [...data, { service_type: undefined, rate: "", commission_pct: "" }],
        parentKay,
      );
    }
  };

  const handleRemoveRow = (index) => {
    handleChange(
      data.filter((_, idx) => idx !== index),
      parentKay,
    );
  };

  // track selected service types
  const selectedServiceTypes = data
    .map((item) => item.service_type)
    .filter((v) => v !== undefined && v !== null);

  return (
    <Table
      bordered
      size="small"
      pagination={false}
      columns={[
        {
          width: 200,
          title: "Service Type",
          dataIndex: "service_type",
          render: (value, record, index) => {
            // Only show unselected options + current value
            const availableOptions = SERVICE_OPTIONS.filter(
              (opt) =>
                opt.value === value ||
                !selectedServiceTypes.includes(opt.value),
            );

            return (
              <Select
                placeholder="Select service type"
                value={value}
                // style={{ width: "100%" }}
                onChange={(val) =>
                  handleFieldChange(val, "service_type", index)
                }
                options={availableOptions}
              />
            );
          },
        },
        {
          width: 200,
          title: "Rate",
          dataIndex: "rate",
          render: (value, record, index) => (
            <Input
              value={value}
              placeholder="Rate"
              onChange={(e) =>
                handleFieldChange(
                  util.handleInteger(e.target.value),
                  "rate",
                  index,
                )
              }
            />
          ),
        },
        {
          width: 200,
          title: "Commission %",
          dataIndex: "commission_pct",
          render: (value, record, index) => (
            <Input
              value={value}
              placeholder="Commission %"
              onChange={(e) =>
                handleFieldChange(
                  util.handleInteger(e.target.value),
                  "commission_pct",
                  index,
                )
              }
            />
          ),
        },
        {
          width: 100,
          render: (_, __, index) => (
            <div style={{ display: "flex", gap: 8 }}>
              {index + 1 === data.length && data.length < 6 && (
                <Button
                  icon={<PlusOutlined />}
                  shape="circle"
                  type="dashed"
                  onClick={handleAddRow}
                />
              )}
              <Button
                icon={<CloseOutlined />}
                shape="circle"
                type="dashed"
                danger
                onClick={() => handleRemoveRow(index)}
              />
            </div>
          ),
        },
      ]}
      dataSource={data}
      rowKey={(record, idx) => idx}
    />
  );
}
