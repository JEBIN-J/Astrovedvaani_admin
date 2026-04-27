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
  Descriptions,
  Divider,
  List,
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
import servicesAstrologer from "../../../services/astrologer";
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../utils/util";
import { Tabs } from "antd";
// import CalendarAvailability from "./CalendarAvailability";
 

const { TabPane } = Tabs;

export default function AstrologerCard({ asignData, setAsignData }) {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [allReadyAsignAstrologer, setAllReadyAsignAstrologer] = useState({});
  const [selectedAstrologer, setSelectedAstrologer] = useState(null);
  const [astrologerConstants, setAstrologerConstants] = useState({
    role: util.constants()?.USER?.ROLE?.ASTROLOGER || null,
    serviceType: util.constants()?.SERVICE?.TYPE || {},
  });

  const [qData, setQData] = useState({
    page: 1,
    limit: 10,
    role: astrologerConstants?.role,
    includeAstrologerDetails: true,
  });

  const viewModalRef = useRef();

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
      title: "Mobile Number",
      dataIndex: "mobileNumber",
    },

    {
      title: "Rating",
      dataIndex: "rating",
    },

    {
      title: "Experience years",
      render: (row) => (
        <span>
          {row?.astrologerDetails?.experience_years || "Not specified"}
        </span>
      ),
    },

    {
      title: "Languages",
      render: (row) => (
        <span>
          {row?.astrologerDetails?.languages_spoken?.length
            ? row?.astrologerDetails?.languages_spoken.join(", ")
            : "Not specified"}
        </span>
      ),
    },

    {
      title: "Specification",
      render: (row) => (
        <span>
          {row?.astrologerDetails?.specializations?.length
            ? row?.astrologerDetails?.specializations.join(", ")
            : "Not specified"}
        </span>
      ),
    },

    {
      title: "Is Online",

      render: (row) =>
        row?.astrologerDetails?.is_online ? (
          <Tag color="green">Yes</Tag>
        ) : (
          <Tag color="red">No</Tag>
        ),
    },
    {
      title: "Action",
      dataIndex: "_id",
      width: 70,
      render: (v, row) => (
        <Space align="center">
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => viewModalRef.current.openView(row)}
          />
        </Space>
      ),
    },
  ];

  console.log("Astrologer Constants:", asignData);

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
      .catch(() => {
        message.error("Failed to fetch data");
      })
      .finally(() => setLoading(false));
  }

  function allReadyAsignAstro() {
    setLoading(true);
    servicesAstrologer
      .listAstrologer({
        astrologerId: asignData?.astrologer_user_id,
        includeAstrologerDetails: true,
      })
      .then((res) => {
        setAllReadyAsignAstrologer(res?.data?.[0] || {});
      })
      .catch(() => {
        message.error("Failed to fetch data");
      })
      .finally(() => setLoading(false));
  }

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

  const rowSelection = {
    type: "radio",
    columnWidth: 48,
    onSelect: (record) => {
      console.log("Selected Astrologer Object:", record);
      setSelectedAstrologer(record);
      setAsignData((prev) => ({
        ...prev,
        astrologer_user_id: record._id,
      }));
    },
  };

  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

  useEffect(() => {
    allReadyAsignAstro();
  }, []);

  console.log("All Ready Assigned Astrologer:", allReadyAsignAstrologer);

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
          List of Astrologers
        </Space>
      }
      extra={
        allReadyAsignAstrologer?.astrologerDetails !== null ? (
          <Row justify="end" gutter={12} align="middle">
            <Col>
              <span style={{ fontWeight: 500, color: "#555" }}>
                Already Astrologer Assigned:
              </span>
            </Col>
            <Col>
              <Button
                type="primary"
                onClick={() =>
                  viewModalRef.current.openView(allReadyAsignAstrologer)
                }
              >
                {allReadyAsignAstrologer?.name ||
                  "View Astrologer"}
              </Button>
            </Col>
          </Row>
        ) : (
          <></>
        )
      }
    >
      <Table
        {...tableProps}
        rowSelection={rowSelection}
        pagination={{ position: ["none"], pageSize: qData.limit }}
        columns={tableColumns}
        dataSource={data.length ? data : []}
        scroll={{ y: "calc(100vh - 340px)", x: "calc(100vw - 387px)" }}
      />
      <ViewAstrologerModal ref={viewModalRef} {...{ astrologerConstants }} />
    </Card>
  );
}

function Search({ qData, setQData, list }) {
  return (
   <Form onSubmitCapture={() => {
      qData.page=1 // Reset page on search
      list();
    }}>
      <Row gutter={12}>
        <Col span={6}>
          <Input
            placeholder="Search by name "
            value={qData.key}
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

const ViewAstrologerModal = forwardRef((props, ref) => {
  const { astrologerConstants } = props;
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});

  useImperativeHandle(ref, () => ({
    openView(viewData) {
      setData(viewData);
      setOpen(true);
    },
  }));

  const astrologer = data?.astrologerDetails || {};

  return (
    <Modal
      style={{ top: 20 }}
      title="Astrologer Details"
      destroyOnClose
      open={open}
      footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      onCancel={() => setOpen(false)}
      width={900}
    >
      <Tabs defaultActiveKey="1" tabPosition="top" type="card">
        {/* Basic Info */}
        <TabPane tab="Basic Info" key="1">
          <Card bordered={false} >
            <Descriptions title="Basic Info" bordered column={2} size="small">
              <Descriptions.Item label="Display Name">
                {data?.astrologerDetails?.display_name}
              </Descriptions.Item>
              <Descriptions.Item label="Mobile">
                {data?.mobileNumber}
              </Descriptions.Item>
              <Descriptions.Item label="Email">{data?.email}</Descriptions.Item>
              <Descriptions.Item label="Rating">
                {data?.rating || "N/A"}
              </Descriptions.Item>
              <Descriptions.Item label="Experience">
                {astrologer?.experience_years || "N/A"} years
              </Descriptions.Item>
              <Descriptions.Item label="Online Status">
                <Tag color={astrologer?.is_online ? "green" : "red"}>
                  {astrologer?.is_online ? "Yes" : "No"}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="Languages & Specializations" key="2">
          <Card bordered={false}>
            <Descriptions
              title="Languages & Specializations"
              size="small"
              column={1}
            >
              <Descriptions.Item label="Languages Spoken">
                {astrologer?.languages_spoken?.join(", ") || "Not specified"}
              </Descriptions.Item>
              <Descriptions.Item label="Specializations">
                {astrologer?.specializations?.join(", ") || "Not specified"}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="KYC Details" key="3">
          <Card bordered={false}>
            <Descriptions title="KYC Details" size="small" column={2}>
              <Descriptions.Item label="Document Type">
                {astrologer?.kyc_details?.document_type || "N/A"}
              </Descriptions.Item>
              <Descriptions.Item label="Document Number">
                {astrologer?.kyc_details?.document_number || "N/A"}
              </Descriptions.Item>
              <Descriptions.Item label="Verified">
                <Tag
                  color={astrologer?.kyc_details?.verified ? "green" : "red"}
                >
                  {astrologer?.kyc_details?.verified ? "Yes" : "No"}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="Services" key="4">
          <Card bordered={false}>
            <Descriptions title="Services" size="small" column={1}>
              <Descriptions.Item>
                {astrologer?.services?.length ? (
                  <List
                    size="small"
                    dataSource={astrologer?.services}
                    renderItem={(service, idx) => {
                      const serviceLabel =
                        Object.entries(
                          astrologerConstants?.serviceType || {}
                        ).find(
                          ([label, value]) => value === service?.service_type
                        )?.[0] ||
                        service?.service_type ||
                        "-";

                      return (
                        <List.Item key={idx}>
                          <span>
                            <b>{serviceLabel}</b> — ₹{service?.rate || 0} per
                            min | Commission: {service?.commission_pct || 0}%
                          </span>
                        </List.Item>
                      );
                    }}
                  />
                ) : (
                  "No services added"
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="Bio" key="5">
          <Card bordered={false}>
            <Descriptions title="Bio" size="small" column={1}>
              <Descriptions.Item>
                {astrologer?.bio || "Not provided"}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>

        <TabPane tab="Calendar Availability" key="6">
          <Card bordered={false}>
            <Descriptions title="Calendar Availability" size="small" column={1}>
              <Descriptions.Item>
                {astrologer?.calendar_availability &&
                Object.keys(astrologer?.calendar_availability).length > 0 ? (
                  <div style={{ paddingLeft: 8 }}>
                    {Object.entries(astrologer.calendar_availability || {}).map(
                      ([day, slots]) => (
                        <div key={day} style={{ marginBottom: 8 }}>
                          <b>🗓 {day.charAt(0).toUpperCase() + day.slice(1)}:</b>
                          <ul style={{ margin: "4px 0 0 16px" }}>
                            {slots.map((slot, idx) => (
                              <li key={idx}>{slot}</li>
                            ))}
                          </ul>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  "No calendar availability set"
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </TabPane>
      </Tabs>
    </Modal>
  );
});
