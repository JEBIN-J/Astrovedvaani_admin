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
    Tag,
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
import serviceAppVersion from "../../../services/app-version"; // adjust path if needed
import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
import { AntdMsg } from "../../../utils/Antd";

export default function AppVersion() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selected, setSelected] = useState([]);
    const [qData, setQData] = useState({ page: 1, limit: 10 });

    const addNewModalRef = useRef();

    const columns = [
        {
            title: "S.No",
            dataIndex: "sno",
            width: 60,
            render: (text, record, index) =>
                index + 1 + (qData.page - 1) * qData.limit,
        },
        {
            title: "Platform",
            dataIndex: "platform",
            width: 100,
            render: (v) => (
                <Tag color={v === "android" ? "green" : "blue"}>
                    {v?.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: "Latest Version",
            dataIndex: "latestVersion",
            width: 120,
        },
        {
            title: "Min Supported Version",
            dataIndex: "minSupportedVersion",
            width: 180,
        },
        {
            title: "Latest Version Code",
            dataIndex: "latestVersionCode",
            width: 150,
        },
        {
            title: "Min Supported Version Code",
            dataIndex: "minSupportedVersionCode",
            width: 200,
        },
        {
            title: "Store URL",
            dataIndex: "storeUrl",
            ellipsis: true,
            width: 120,
            render: (v) =>
                v ? (
                    <a
                        href={v}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#000" }}
                    >
                        {v}
                    </a>
                ) : (
                    "-"
                ),
        },
        {
            title: "Status",
            dataIndex: "status",
            width: 100,
            render: (status) => (
                <Tag color={status === "ACTIVE" ? "green" : "red"}>
                    {status || "-"}
                </Tag>
            ),
        },
        {
            title: "Action",
            dataIndex: "_id",
            width: 140,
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

                    <Popconfirm
                        title={`Are you sure to ${row.status === "ACTIVE" ? "deactivate" : "activate"
                            } this?`}
                        onConfirm={() => toggleStatus(row._id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button size="small" type="default">
                            {row.status === "ACTIVE" ? "Deactivate" : "Activate"}
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    function list() {
        setLoading(true);
        serviceAppVersion
            .listAppVersion(qData)
            .then((res) => {
                // Response shape: { success, appVersions: [], pagination: { page, limit, total, pages } }
                setData(
                    (res?.appVersions || []).map((v) => ({ ...v, key: v._id }))
                );
                setQData((prev) => ({
                    ...prev,
                    limit: res?.pagination?.limit ?? prev.limit,
                    page: res?.pagination?.page ?? prev.page,
                    total: res?.pagination?.total ?? 0,
                }));
            })
            .catch((e) => {
                message.error(e?.message || "Failed to load app versions");
            })
            .finally(() => setLoading(false));
    }

    const deleteData = (id) => {
        serviceAppVersion
            .deleteAppVersion(id)
            .then((res) => {
                message.success(res?.message || "Deleted successfully");
                list();
                setSelected([]);
            })
            .catch((err) => {
                message.error(err?.message || "Delete failed");
            });
    };

    const toggleStatus = (id) => {
        serviceAppVersion
            .toggleAppVersionStatus(id)
            .then((res) => {
                message.success(res?.message || "Status updated successfully");
                list();
            })
            .catch((err) => {
                message.error(err?.message || "Toggle failed");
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
                    List of App Versions
                </Space>
            }
            extra={
                <Row justify="end" gutter={12}>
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
        <Form
            onSubmitCapture={() => {
                qData.page = 1; // Reset page on search
                list();
            }}
        >
            <Row gutter={[12, 12]}>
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
                <Col span={3}>
                    <Button type="primary" htmlType="submit">
                        Search
                    </Button>
                </Col>
            </Row>
        </Form>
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

    const handleChange = (value) =>
        setData((prev) => ({ ...prev, ...value }));

    const saveAdd = () => {
        setAjxRequesting(true);
        serviceAppVersion
            .createAppVersion(data)
            .then((res) => {
                AntdMsg(res?.message || "App version added successfully");
                list();
                setOpen(false);
            })
            .catch((err) => {
                AntdMsg(err?.message || "Failed to add", "error");
            })
            .finally(() => setAjxRequesting(false));
    };

    const saveEdit = () => {
        setAjxRequesting(true);
        serviceAppVersion
            .updateAppVersion(data?._id, data)
            .then((res) => {
                AntdMsg(res?.message || "App version updated successfully");
                list();
                setOpen(false);
            })
            .catch((err) => {
                AntdMsg(err?.message || "Failed to update", "error");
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
            title={data?._id ? "Edit App Version" : "Add App Version"}
            style={{ top: 20 }}
            open={open}
            onOk={save}
            okButtonProps={{ disabled: ajxRequesting }}
            onCancel={() => setOpen(false)}
            destroyOnClose
            maskClosable={false}
            width={900}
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
            <Spin spinning={ajxRequesting}>
                <Form layout="vertical">
                    <Row gutter={20} style={{ marginTop: 20 }}>
                        <Col span={12}>
                            <Form.Item label="Platform" required>
                                <Select
                                    style={{ width: "100%" }}
                                    value={data?.platform}
                                    onChange={(value) => handleChange({ platform: value })}
                                    placeholder="Select platform"
                                    options={[
                                        { label: "Android", value: "android" },
                                        { label: "iOS", value: "ios" },
                                    ]}
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Latest Version" required>
                                <Input
                                    value={data?.latestVersion}
                                    onChange={(e) =>
                                        handleChange({ latestVersion: e.target.value })
                                    }
                                    placeholder="e.g. 1.2.5"
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Min Supported Version" required>
                                <Input
                                    value={data?.minSupportedVersion}
                                    onChange={(e) =>
                                        handleChange({ minSupportedVersion: e.target.value })
                                    }
                                    placeholder="e.g. 1.1.0"
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Latest Version Code" required>
                                <Input
                                    type="number"
                                    value={data?.latestVersionCode}
                                    onChange={(e) =>
                                        handleChange({
                                            latestVersionCode: Number(e.target.value) || 0,
                                        })
                                    }
                                    placeholder="e.g. 125"
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Min Supported Version Code" required>
                                <Input
                                    type="number"
                                    value={data?.minSupportedVersionCode}
                                    onChange={(e) =>
                                        handleChange({
                                            minSupportedVersionCode: Number(e.target.value) || 0,
                                        })
                                    }
                                    placeholder="e.g. 110"
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item label="Store URL" required>
                                <Input
                                    value={data?.storeUrl}
                                    onChange={(e) =>
                                        handleChange({ storeUrl: e.target.value })
                                    }
                                    placeholder="https://play.google.com/... or App Store link"
                                />
                            </Form.Item>
                        </Col>

                        <Col span={24}>
                            <Form.Item label="Update Message" required>
                                <Input.TextArea
                                    value={data?.updateMessage}
                                    onChange={(e) =>
                                        handleChange({ updateMessage: e.target.value })
                                    }
                                    placeholder="A new version is available with performance improvements and bug fixes..."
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