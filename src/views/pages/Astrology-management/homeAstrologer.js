
/* eslint-disable react-hooks/exhaustive-deps */
import {
    Table,
    Button,
    Form,
    Row,
    Col,
    Spin,
    Card,
    Input,
    Space,
    Tag,
    Modal,
    Cascader,
    Tooltip,
    Select,
} from "antd";
import {
    ArrowLeftOutlined,
    PlusOutlined,
    MenuOutlined,
} from "@ant-design/icons";
import {
    useEffect,
    useState,
    forwardRef,
    useImperativeHandle,
    useRef,
} from "react";
import servicesHomeAstrologer from "../../../services/astrologer";

import Pagination from "../../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../../utils/util";
import { AntdMsg } from "../../../utils/Antd";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
    SortableContext,
    useSortable,
    horizontalListSortingStrategy,
    arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const { SHOW_CHILD } = Cascader;

export default function HomeAstrologer() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [qData, setQData] = useState({ page: 1, limit: 10 });
    const [astrologers, setAstrologers] = useState([]);

    const addNewModalRef = useRef();
    const [astrologerConstants, setAstrologerConstants] = useState({
        role: util.constants()?.USER?.ROLE?.ASTROLOGER || null,
        serviceType: util.constants()?.SERVICE?.TYPE || {},
        varificationStatus: util.constants()?.USER?.VERIFICATION_STATUS || {},
    });

    const columns = [
        {
            title: "S.No",
            dataIndex: "sno",
            width: 50,
            render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
        },
        {
            title: "Name",
            render: (row) => (
                <span>{row?.user?.name || "Not specified"}</span>
            ),
        },
        {
            title: "Display Name",
            render: (row) => (
                <span>{row?.astrologer?.display_name || "Not specified"}</span>
            ),
        },
        {
            title: "Mobile Number",

            render: (row) => (
                <span>{row?.user?.mobileNumber || "Not specified"}</span>
            ),
        },
        {
            title: "Experience",
            width: 100,
            render: (row) => (
                <span>
                    {row?.astrologer?.experience_years || "Not specified"}
                </span>
            ),
        },
        {
            title: "Languages",
            render: (row) => {
                const langs = row?.astrologer?.languages_spoken || [];
                const text = langs.length ? langs.join(", ") : "Not specified";
                const displayText = text.length > 5 ? text.slice(0, 5) + "..." : text;

                return (
                    <Tooltip title={text}>
                        <span>{displayText}</span>
                    </Tooltip>
                );
            },
        },
        {
            title: "Specification",
            render: (row) => {
                const specs = row?.astrologer?.specializations || [];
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
                row?.astrologer?.is_online ? (
                    <Tag color="green">Yes</Tag>
                ) : (
                    <Tag color="red">No</Tag>
                ),
        },
        {
            title: "Verification Status",
            render: (text, record) => {
                return (
                    Object.entries(astrologerConstants?.varificationStatus || {}).find(
                        ([key, val]) => val === record?.user?.verificationStatus
                    )?.[0] || "-"
                );
            },
        },
    ];

    const list = () => {
        setLoading(true);
        servicesHomeAstrologer
            .listHomeAstrologer(qData)
            .then((res) => {
                setData(res.data.map((v) => ({ ...v, key: v._id })));
                // setQData({
                //   ...qData,
                //   total: res.pagination.totalItems,
                //   page: res.pagination.currentPage,
                //   limit: res.pagination.pageSize,
                // });
            })
            .finally(() => setLoading(false));
    };

    const listAstrologer = () => {
        setLoading(true);
        servicesHomeAstrologer
            .listAstrologer({ role: astrologerConstants.role, limit: 5000, includeAstrologerDetails: true, })
            .then((res) => {
                setAstrologers(res?.data);
                // setQData({
                //   ...qData,
                //   total: res.pagination.totalItems,
                //   page: res.pagination.currentPage,
                //   limit: res.pagination.pageSize,
                // });
            })
            .finally(() => setLoading(false));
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

    useEffect(() => {
        listAstrologer();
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
                    List of Home Page Astrologers
                </Space>
            }
            extra={
                <Row justify="end" gutter={12}>
                    <Space>

                        <Col>
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={() => addNewModalRef.current.openForm(data)}
                            >
                                Edit
                            </Button>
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
                    </Space>
                </Row>
            }

        >
            <Table
                {...tableProps}
                pagination={{ position: ["none"], pageSize: qData.limit }}
                columns={tableColumns}
                dataSource={data.length ? data : []}
                scroll={{ y: "calc(100vh - 340px)", x: "max-content" }}
            />
            <AddForm ref={addNewModalRef} {...{ list, astrologers }} />
        </Card>
    );
}

function Search({ qData, setQData, list }) {
    return (
        <Form onSubmitCapture={() => {
            qData.page = 1 // Reset page on search
            list();
        }}>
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

const AddForm = forwardRef(({ list, astrologers }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt
                ? {
                    _id: "1",
                    astrologer_ids: (dt || []).map((a) => a?.astrologer?._id),
                }
                : {
                    astrologer_ids: [],
                });
        },
    }));

    const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

    const saveAdd = () => {
        setAjxRequesting(true);
        servicesHomeAstrologer
            .addHomeAstrologer(data)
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
        servicesHomeAstrologer
            .updateHomeAstrologer(data._id, data)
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

    const DraggableTag = ({ tagProps, id }) => {
        const {
            attributes,
            listeners,
            setNodeRef,
            transform,
            transition,
            isDragging,
        } = useSortable({ id });

        const style = {
            transform: CSS.Transform.toString(transform),
            transition,
            display: "inline-flex",
            alignItems: "center",
            background: isDragging ? "#e6f4ff" : undefined,
            borderRadius: 6,
            padding: "2px 4px",
            boxShadow: isDragging ? "0 4px 12px rgba(0,0,0,0.15)" : undefined,
            opacity: isDragging ? 0.9 : 1,
        };

        return (
            <span ref={setNodeRef} style={style}>
                {/* Drag Handle */}
                <span
                    {...attributes}
                    {...listeners}
                    onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                    }}
                    style={{
                        cursor: "grab",
                        padding: "0 6px",
                        display: "flex",
                        alignItems: "center",
                        color: "#999",
                    }}
                >
                    <MenuOutlined />
                </span>

                {/* Tag */}
                <Tag
                    closable={!isDragging}
                    onClose={tagProps?.onClose}
                    style={{ marginRight: 3 }}
                >
                    {tagProps?.label}
                </Tag>
            </span>
        );
    };

    return (
        <Modal
            title={data._id ? "Edit Home Page Astrologer" : "Add Home Page Astrologer"}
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
                            <Form.Item label="Choose Astrologer" required>
                                <DndContext
                                    collisionDetection={closestCenter}
                                    onDragEnd={({ active, over }) => {
                                        if (over && active?.id !== over?.id) {
                                            setData((prev) => ({
                                                ...prev,
                                                astrologer_ids: arrayMove(
                                                    prev?.astrologer_ids,
                                                    prev?.astrologer_ids?.indexOf(active?.id),
                                                    prev?.astrologer_ids?.indexOf(over?.id)
                                                ),
                                            }));
                                        }
                                    }}
                                >
                                    <SortableContext
                                        items={data?.astrologer_ids}
                                        strategy={horizontalListSortingStrategy}
                                    >
                                        <Select
                                            style={{ width: "100%" }}
                                            size="large"
                                            mode="multiple"

                                            optionFilterProp="label"
                                            placeholder="Choose astrologer"


                                            value={data?.astrologer_ids || []}
                                            onChange={(value) =>
                                                setData({ ...data, astrologer_ids: value })
                                            }
                                            tagRender={(tagProps) => (
                                                <DraggableTag
                                                    id={tagProps?.value}
                                                    tagProps={tagProps}
                                                />
                                            )}
                                            showSearch={{
                                                filterOption: (input, option) =>
                                                    (option?.name ?? '').toLowerCase().includes(input.toLowerCase()),
                                            }}


                                            options={astrologers?.map((a) => ({
                                                name: a?.name,
                                                label: `${a?.name} - ${a?.astrologerDetails?.display_name}`,
                                                value: a?.astrologerDetails?._id,
                                            }))}
                                        />
                                        <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>
                                            Drag astrologers to reorder display priority
                                        </div>
                                    </SortableContext>
                                </DndContext>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Spin>
        </Modal>
    );
});