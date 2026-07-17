// /* eslint-disable react-hooks/exhaustive-deps */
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
  DatePicker,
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
import servicesBanner from "../../services/banner";
import servicesBlog from "../../services/blog";
import servicesProduct from "../../services/product";
import servicesAstrologer from "../../services/astrologer";
import servicesPooja from "../../services/pooja";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../utils/util";
import { AntdMsg } from "../../utils/Antd";

import UploadImage from "../../utils/UploadImage";
const { SHOW_CHILD } = Cascader;

export default function Banner() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [blog, setBlog] = useState([]);
  const [product, setProduct] = useState([]);
  const [astrologer, setAstrologer] = useState([]);
  const [pooja, setPooja] = useState([]);
  const [qData, setQData] = useState({ page: 1, limit: 10 });
  const [constants, setConstants] = useState({
    role: util.constants()?.USER?.ROLE?.ASTROLOGER || null,

  });

  const addNewModalRef = useRef();
  const [bannerConstants, setBannerConstants] = useState({
    type: util.constants()?.BANNER_TYPE || {},
  });

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      width: 50,
      render: (text, record, index) => index + 1 + (qData.page - 1) * qData.limit,
    },
    {
      title: "Title",
      dataIndex: "title",
    },
    {
      title: "Banner Type",
      render: (text, record) => {
        const typeKey =
          Object.entries(bannerConstants?.type || {}).find(
            ([key, val]) => val === record?.bannerType
          )?.[0] || "-";

        return typeKey.replace(/_/g, " ");
      },
    },
    {
      title: "Image",
      render: (v, row) => (
        <Image
          width={50}
          height={50}
          src={row?.imageUrl || "/images/no-image.png"}
          alt="Image"
          style={{ objectFit: "contain" }}
        />
      ),
    },
    {
      title: "Position",
      dataIndex: "position",
    },

    {
      title: "Active",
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
    servicesBanner
      .listBanner(qData)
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
    servicesBanner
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
    servicesBanner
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
    footer: () => <Pagination {...{ qData, setQData }} />,
  };


  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

  useEffect(() => {
    servicesBlog.listBlog({ limit: 1000 }).then((res) => {
      setBlog((res?.data || []).map((a) => ({ label: a?.title, value: a?._id, slug: a?.slug })));
    });
    servicesProduct.listProduct({ limit: 1000 }).then((res) => {
      setProduct((res?.data || []).map((a) => ({ label: a?.name, value: a?._id, slug: a?.slug })));
    }
    );
    servicesAstrologer.listAstrologer({ limit: 1000, role: constants?.role, includeAstrologerDetails: true }).then((res) => {
      setAstrologer((res?.data || []).map((a) => ({ label: a?.name, value: a?.astrologerDetails?._id, slug: a?.slug })));
    }
    );
    servicesPooja.listPooja({ limit: 1000 }).then((res) => {
      setPooja((res?.data || []).map((a) => ({ label: a?.name, value: a?._id, slug: a?.slug })));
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
          List of Banners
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
        scroll={{ y: "calc(100vh - 340px)", x: "max-content" }}
      />
      <AddForm ref={addNewModalRef} {...{ list, bannerConstants, blog, product, pooja, astrologer }} />
    </Card>
  );
}

const AddForm = forwardRef(({ list, bannerConstants, blog, product, pooja, astrologer }, ref) => {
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
    servicesBanner
      .addBanner(data)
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
    servicesBanner
      .updateBanner(data._id, data)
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
  console.log("Image URL:", data);
  return (
    <Modal
      title={data._id ? "Edit Banner" : "Add Banner"}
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
            <Col span={12}>
              <Form.Item label="Title">
                <Input
                  value={data?.title}
                  onChange={(e) => handleChange({ title: e.target.value })}
                  placeholder="Title"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Position">
                <Input
                  type="number"
                  value={data?.position}
                  onChange={(e) =>
                    handleChange({
                      position: Number(util.handleInteger(e.target.value)),
                    })
                  }
                  placeholder="ex: 1"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Banner Type" required>
                <Select
                  style={{ width: "100%" }}
                  value={data?.bannerType}
                  onChange={(value) => {
                    handleChange({ bannerType: value, redirectId: "", slug: "" });
                  }}
                  placeholder=""
                  options={[
                    {
                      label: "Blog",
                      value: bannerConstants?.type?.BLOG_PAGE,
                    },
                    {
                      label: "Product ",
                      value: bannerConstants?.type?.PRODUCT_PAGE,
                    },
                    {
                      label: "Astrologer",
                      value: bannerConstants?.type?.ASTROLOGER_LISTING_PAGE,
                    },
                    {
                      label: "Pooja",
                      value: bannerConstants?.type?.POOJA_PAGE,
                    },
                  ]}
                />
              </Form.Item>
            </Col>
            {data?.bannerType === bannerConstants?.type?.BLOG_PAGE && (
              <Col span={12}>
                <Form.Item label="Select Blog" required>
                  <Select
                    showSearch={{
                      optionFilterProp: ['label',],
                    }}
                    placeholder="Select blog"
                    value={data?.redirectData?.title}
                    onChange={(value) => handleChange({ redirectId: value })}
                    options={(blog || []).map((b) => ({
                      label: b?.label,
                      value: b?.value,
                      slug: b?.slug,
                    }))}

                  />
                </Form.Item>
              </Col>
            )}

            {data?.bannerType === bannerConstants?.type?.PRODUCT_PAGE && (
              <Col span={12}>
                <Form.Item label="Select Product" required>
                  <Select
                    showSearch={{
                      optionFilterProp: ['label',],
                    }}
                    placeholder="Select product"
                    value={data?.redirectData?.name}
                    onChange={(value, slug) => handleChange({ redirectId: value, slug: slug?.slug })}
                    options={(product || []).map((b) => ({
                      label: b?.label,
                      value: b?.value,
                      slug: b?.slug,
                    }))}

                  />
                </Form.Item>
              </Col>
            )}

            {data?.bannerType === bannerConstants?.type?.ASTROLOGER_LISTING_PAGE && (
              <Col span={12}>
                <Form.Item label="Select Astrologer" required>
                  <Select
                    showSearch={{
                      optionFilterProp: ['label',],
                    }}
                    placeholder="Select astrologer"
                    value={data?.redirectData?._id}
                    onChange={(value, slug) => handleChange({ redirectId: value, slug: slug?.slug })}
                    options={(astrologer || []).map((b) => ({
                      label: b?.label,
                      value: b?.value,
                      slug: b?.slug,
                    }))}

                  />
                </Form.Item>
              </Col>
            )}

            {data?.bannerType === bannerConstants?.type?.POOJA_PAGE && (
              <Col span={12}>
                <Form.Item label="Select Pooja" required>
                  <Select
                    showSearch={{
                      optionFilterProp: ['label',],
                    }}
                    placeholder="Select pooja"
                    value={data?.redirectData?.name}
                    onChange={(value, slug) => handleChange({ redirectId: value, slug: slug?.slug })}
                    options={(pooja || []).map((b) => ({
                      label: b?.label,
                      value: b?.value,
                      slug: b?.slug,
                    }))}

                  />
                </Form.Item>
              </Col>
            )}

            {!data?.isPromotional ? (
              <Col span={24}>
                <Form.Item
                  label="Upload Cover Image"
                  extra={
                    <span style={{ fontSize: "12px", color: "#888" }}>
                      Recommended size: 2048×596px (max 5 MB) for good design standards.
                    </span>
                  }
                >
                  <UploadImage
                    value={data?.imageUrl ? [{ url: data?.imageUrl }] : []}
                    count={1}
                    onChange={(v) =>
                      handleChange({
                        imageUrl: v?.[0]?.url || "",
                      })
                    }
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
            ) : (
              <Col span={24}>
                <Form.Item
                  label="Upload Promotional Image"
                  extra={
                    <span style={{ fontSize: "12px", color: "#888" }}>
                      Recommended size: 1080 × 1920 px (max 5 MB) for promotional banner.
                    </span>
                  }
                >
                  <UploadImage
                    value={data?.promotionalImageUrl ? [{ url: data?.promotionalImageUrl }] : []}
                    count={1}
                    onChange={(v) =>
                      handleChange({
                        promotionalImageUrl: v?.[0]?.url || "",
                      })
                    }
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
            )}

            <Col span={24}>
              <Form.Item label="Is Promotional" valuePropName="checked">
                <Switch
                  checked={data?.isPromotional}
                  onChange={(checked) =>
                    setData({ ...data, isPromotional: checked })
                  }
                />
              </Form.Item>
            </Col>

            {data?.isPromotional && (
              <>
                <Col span={12}>
                  <Form.Item label="Start Date" required>
                    <DatePicker
                      showTime
                      style={{ width: "100%" }}
                      value={data?.startDate ? moment(data.startDate) : null}
                      onChange={(date) =>
                        handleChange({
                          startDate: date ? date.toISOString() : "",
                        })
                      }
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item label="End Date" required>
                    <DatePicker
                      showTime
                      style={{ width: "100%" }}
                      value={data?.endDate ? moment(data.endDate) : null}
                      onChange={(date) =>
                        handleChange({
                          endDate: date ? date.toISOString() : "",
                        })
                      }
                    />
                  </Form.Item>
                </Col>
              </>
            )}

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
