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
  CloseOutlined,
} from "@ant-design/icons";
import React, {
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
} from "react";
import servicesProduct from "../../services/product";
import servicesCategory from "../../services/category";
import servicesTaxSlab from "../../services/taxSlab";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";
import TinyMce from "../../utils/TinyMce";
// import UploadImage from '../../utils/UploadImage';
import moment from "moment";
import util from "../../utils/util";
import UploadImage from "../../utils/UploadImage";
import UploadVideo from "../../utils/UploadVideo";
import UploadFile from "../../utils/UploadCSV";
import { AntdMsg } from "../../utils/Antd";
const { SHOW_CHILD } = Cascader;

export default function Product() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState([]);
  const [gstSlab, setGstSlab] = useState([]);

  const [productConstants, setProductConstants] = useState(
    util.constants()?.PRODUCT?.MEDIA_TYPE || {},
  );
  const [constants, setConstants] = useState(
    util.constants()?.TAX?.CONTEXT || {},
  );
  const [qData, setQData] = useState({ page: 1, limit: 10, role: 100 });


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
      title: "SKU",
      render: (_, row) =>
        row?.variants?.length > 0 ? (
          <span>Multiple Variants</span>
        ) : (
          <span>{row?.sku || "-"}</span>
        ),
    },
    // {
    //   title: "Image",
    //   dataIndex: "thumbnailImage",
    //   width: 100,
    // },
    {
      title: "Category",
      render: (v, row) => {
        return <span>{row?.category?.name || "-"}</span>;
      },
    },
    {
      title: "Discount",
      render: (v, row) =>
        row?.variants?.length > 0 ? (
          <span>Multiple Variants</span>
        ) : (
          <span>{row?.discount || "-"}%</span>
        ),
    },

    {
      title: "Gst percent",

      render: (v, row) =>
        row?.variants?.length > 0 ? (
          <span>Multiple Variants</span>
        ) : (
          <span>{row?.gst_percent || "-"}%</span>
        ),
    },

    {
      title: "Base price",
      dataIndex: "base_price",
      render: (text, row) =>
        row?.variants?.length > 0 ? (
          <span>Multiple Variants</span>
        ) : (
          <span> ₹{row?.base_price || "-"}</span>
        ),
    },

    {
      title: "Selling price",
      dataIndex: "selling_price",
      render: (text, row) =>
        row?.variants?.length > 0 ? (
          <span>Multiple Variants</span>
        ) : (
          <span> ₹{row?.selling_price || "-"}</span>
        ),
    },

    {
      title: "Action",
      dataIndex: "_id",
      width: 100,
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
    servicesProduct
      .listProduct(qData)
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

  const deleteData = (ids) => {
    servicesProduct
      .delete(ids)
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
    servicesProduct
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
    rowSelection: {
      onChange: (selectedRowKeys) => setSelected(selectedRowKeys),
    },
  };

  useEffect(() => {
    list();
  }, [qData.page, qData.limit]);

  useEffect(() => {
    servicesCategory.listCategory().then((res) => {
      setCategory(res?.data);
    });
    servicesTaxSlab
      .listTaxSlab({ taxContext: constants?.PRODUCT })
      .then((res) => {
        setGstSlab(res?.data);
      });
  }, [qData.page, qData.limit]);

  const exportToCSV = () => {
    if (!data.length) {
      message.warning("No data to export");
      return;
    }

    const headers = [
      "Name",
      "SKU",
      "Category",
      "Discount (%)",
      "GST (%)",
      "Base Price",
      "Selling Price",
    ];

    const rows = data.map((row) => [
      row?.name || "-",

      row?.variants?.length > 0 ? "Multiple Variants" : row?.sku || "-",

      row?.category?.name || "-",

      row?.variants?.length > 0 ? "Multiple Variants" : (row?.discount ?? "-"),

      row?.variants?.length > 0
        ? "Multiple Variants"
        : (row?.gst_percent ?? "-"),

      row?.variants?.length > 0
        ? "Multiple Variants"
        : (row?.base_price ?? "-"),

      row?.variants?.length > 0
        ? "Multiple Variants"
        : (row?.selling_price ?? "-"),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", `products_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
          List of Products
        </Space>
      }
      extra={
        <Row justify="end" gutter={12}>
          <Col>
            <Button type="primary" onClick={exportToCSV}>
              Export
            </Button>
          </Col>

          <Col>
            {selected.length > 0 && (
              <Popconfirm
                title="Are you sure to delete selected?"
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
        {...{ list, category, productConstants, gstSlab }}
      />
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

const AddForm = forwardRef(
  ({ list, category, productConstants, gstSlab }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [useVariants, setUseVariants] = useState(false);
    const [ajxRequesting, setAjxRequesting] = useState(false);

    useImperativeHandle(ref, () => ({
      openForm(dt) {
        setOpen(true);
        setData(dt ? { ...dt } : {});
        setUseVariants(dt?.variants?.length > 0 ? true : false);
      },
    }));

    const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

    const saveAdd = () => {
      setAjxRequesting(true);
      servicesProduct
        .addProduct(data)
        .then((res) => {
          AntdMsg("Product added successfully");
          list();
          setOpen(false);
        })
        .catch((err) => {
          AntdMsg(
            err?.response?.data?.message ||
              err?.data?.message ||
              err?.message ||
              "Something went wrong",
            "error",
          );
        })
        .finally(() => setAjxRequesting(false));
    };

    const saveEdit = () => {
      setAjxRequesting(true);
      servicesProduct
        .updateProduct(data._id, data)
        .then((res) => {
          AntdMsg("Product updated successfully");
          list();
          setOpen(false);
        })
        .catch((err) => {
          AntdMsg(
            err?.response?.data?.message ||
              err?.data?.message ||
              err?.message ||
              "Something went wrong",
            "error",
          );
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

    // const VariantHandler = (checked) => {
    //   if (checked) {
    //     setData((prev) => ({
    //       ...prev,
    //       sku: "",
    //       base_price: null,
    //       selling_price: null,
    //       gst_percent: null,
    //       discount: null,
    //       variants: [],
    //     }));
    //     setUseVariants(true);
    //   } else {
    //     setData((prev) => ({
    //       ...prev,
    //       variants: [],
    //     }));
    //     setUseVariants(false);
    //   }
    // };
    return (
      <Modal
        title={data._id ? "Edit Product" : "Add Product"}
        style={{ top: 20 }}
        open={open}
        onOk={save}
        okButtonProps={{ disabled: ajxRequesting }}
        onCancel={() => setOpen(false)}
        destroyOnClose
        maskClosable={false}
        width={1200}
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
                <Form.Item label="Name" required>
                  <Input
                    value={data?.name}
                    onChange={(e) => handleChange({ name: e.target.value })}
                    placeholder="Wireless Mouse"
                  />
                </Form.Item>
              </Col>

              {/* <Col span={12}>
                <Form.Item label="Choose Category" required>
                  <Cascader
                    style={{ width: "100%" }}
                    value={data?.category_id}
                    options={category}
                    onChange={(e) => {
                      handleChange({ category_id: e });
                    }}
                    placeholder="Choose categories"
                    maxTagCount="responsive"
                    showCheckedStrategy={SHOW_CHILD}
                  />
                </Form.Item>
              </Col> */}

              <Col span={12}>
                <Form.Item label="Choose Category" required>
                  <Select
                    style={{ width: "100%" }}
                    value={data?.category_id}
                    onChange={(value) => handleChange({ category_id: value })}
                    placeholder="Choose category"
                    options={(category || []).map((cat) => ({
                      label: cat.name,
                      value: cat._id,
                    }))}
                    notFoundContent="No categories available"
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <TinyMce
                  value={data?.description}
                  onChange={(v) => {
                    data.description = v;
                  }}
                />
              </Col>

              <Col span={24}>
                <Form.Item label="Summary" required>
                  <Input.TextArea
                    value={data?.summary}
                    onChange={(e) => handleChange({ summary: e.target.value })}
                    placeholder="Summary of product"
                    rows={4}
                  />
                </Form.Item>
              </Col>

              {/* {useVariants == false ? (
                <> */}
              <Col span={12}>
                <Form.Item label="SKU" required>
                  <Input
                    value={data?.sku}
                    disabled={!!data?._id}
                    onChange={(e) => handleChange({ sku: e.target.value })}
                    placeholder="WMOUSE123"
                  />
                </Form.Item>
              </Col>

              {/* <Col span={12}>
                <Form.Item label="Base Price" required>
                  <Input
                    type="number"
                    value={data?.base_price}
                    onChange={(e) =>
                      handleChange({
                        base_price: Number(util.handleInteger(e.target.value)),
                      })
                    }
                    placeholder="1000"
                  />
                </Form.Item>
              </Col> */}

              <Col span={12}>
                <Form.Item label="Selling Price" required>
                  <Input
                    type="number"
                    value={data?.selling_price}
                    onChange={(e) =>
                      handleChange({
                        selling_price: Number(
                          util.handleInteger(e.target.value),
                        ),
                      })
                    }
                    placeholder="800"
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="GST Percent" required>
                  <Select
                    style={{ width: "100%" }}
                    value={data?.gst_percent}
                    onChange={(value) => handleChange({ gst_percent: value })}
                    placeholder="18"
                    options={(gstSlab || []).map((cat) => ({
                      label: cat.rate + "%",
                      value: cat.rate,
                    }))}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item label="Discount" required>
                  <Input
                    type="number"
                    value={data?.discount}
                    onChange={(e) =>
                      handleChange({
                        discount: Number(util.handleInteger(e.target.value)),
                      })
                    }
                    placeholder="50"
                  />
                </Form.Item>
              </Col>
              {/* </>
              ) : null} */}
              <Col span={24}>
                {/* Your existing image uploader (commented out for now) */}
                {/* <Form.Item label="Upload Cover Image" required>
            <UploadImage
              value={data.image ? [data.image] : []}
              count={1}
              onChange={(v) => handleChange({ image: v?.[0] })}
              listType="picture-card"
            />
          </Form.Item> */}
              </Col>

              {/* <Col span={24}>
                <Form.Item label="Has Variants?">
                  <Switch
                    checked={useVariants}
                    onChange={(checked) => VariantHandler(checked)}
                  />
                </Form.Item>
              </Col> */}

              {/* {useVariants && (
                <Col span={24}>
                  <Form.Item label={<h3>Variants</h3>}>
                    {!data?.variants || data?.variants.length === 0 ? (
                      <Button
                        type="dashed"
                        block
                        icon={<PlusOutlined />}
                        onClick={() =>
                          setData({
                            ...data,
                            variants: [
                              {
                                rati: null,
                                sku: "",
                                base_price: null,
                                selling_price: null,
                                gst_percent: null,
                                discount: null,
                              },
                            ],
                          })
                        }
                      >
                        Add Variants
                      </Button>
                    ) : (
                      <Variant
                        {...{ productConstants }}
                        variantDetails={data?.variants}
                        parentKay="Variants"
                        handleChange={(newData) =>
                          setData({ ...data, variants: newData })
                        }
                      />
                    )}
                  </Form.Item>
                </Col>
              )} */}
              <Col span={12}>
                <Form.Item
                  label="Upload Thumbnail Image url"
                  required
                  extra={
                    <span style={{ fontSize: "12px", color: "#888" }}>
                      Recommended:size 400×242px (max 5 MB) for good design
                      standards.
                    </span>
                  }
                >
                  <UploadImage
                    value={
                      data?.thumbnailImage
                        ? [{ url: data?.thumbnailImage }]
                        : []
                    } // wrap single value in array
                    count={1} // single file only
                    requiredWidth={400}
                    requiredHeight={242}
                    onChange={(v) =>
                      handleChange({
                        thumbnailImage: v?.[0]?.url || "", // store only first file's URL
                      })
                    }
                    listType="picture-card"
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item label={<h3>Media</h3>}>
                  {!data?.media || data?.media.length === 0 ? (
                    <Button
                      type="dashed"
                      block
                      icon={<PlusOutlined />}
                      onClick={() =>
                        setData({
                          ...data,
                          media: [
                            {
                              type: undefined,
                              url: "",
                            },
                          ],
                        })
                      }
                    >
                      Add Media
                    </Button>
                  ) : (
                    <VariantMedia
                      {...{ productConstants }}
                      variantDetails={data?.media}
                      parentKay="Media"
                      handleChange={(newData) =>
                        setData({ ...data, media: newData })
                      }
                    />
                  )}
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Spin>
      </Modal>
    );
  },
);

function VariantMedia({
  variantDetails: data,
  parentKay,
  handleChange,
  productConstants,
}) {
  const SERVICE_OPTIONS = [
    { label: "IMAGE", value: productConstants?.IMAGE },
    { label: "VIDEO", value: productConstants?.VIDEO },
    { label: "DOCUMENT", value: productConstants?.DOCUMENT },
  ];

  const handleFieldChange = (value, fieldName, index) => {
    const newData = data?.map((item, i) => {
      if (i === index) {
        return { ...item, [fieldName]: value };
      }
      return item;
    });
    handleChange(newData, parentKay);
  };

  const handleAddRow = () => {
    if (data.length < 100) {
      handleChange([...data, { type: undefined, url: "" }], parentKay);
    }
  };

  const handleRemoveRow = (index) => {
    handleChange(
      data.filter((_, idx) => idx !== index),
      parentKay,
    );
  };

  // // track selected service types
  // const selectedServiceTypes = data
  //   .map((item) => item.service_type)
  //   .filter((v) => v !== undefined && v !== null);

  return (
    <Table
      bordered
      size="small"
      pagination={false}
      columns={[
        {
          width: 200,
          title: " Type",
          dataIndex: "type",
          render: (value, record, index) => {
            // // Only show unselected options + current value
            // const availableOptions = SERVICE_OPTIONS.filter(
            //   (opt) =>
            //     opt.value === value || !selectedServiceTypes.includes(opt.value)
            // );

            return (
              <Select
                placeholder="Select service type"
                value={value}
                // style={{ width: "100%" }}
                onChange={(val) => handleFieldChange(val, "type", index)}
                options={SERVICE_OPTIONS}
              />
            );
          },
        },
        {
          title: "Media",
          dataIndex: "url",
          width: 320,
          render: (value, record, index) => {
            let note = "";

            if (record?.type === productConstants?.IMAGE)
              note =
                "Recommended: size 800×800px (max 5 MB) for good design standards.";
            else if (record?.type === productConstants?.VIDEO)
              note = "Recommended: MP4 format, less than 5MB";
            else if (record?.type === productConstants?.DOCUMENT)
              note =
                "Recommended:  Upload clear, readable files (PDF, DOC, DOCX, or CSV). Max size 5 MB. ";

            return (
              <div>
                {record.type === productConstants?.IMAGE && (
                  <UploadImage
                    value={value ? [{ url: value }] : []}
                    count={1}
                    requiredWidth={800}
                    requiredHeight={800}
                    onChange={(v) =>
                      handleFieldChange(v?.[0]?.url || "", "url", index)
                    }
                  />
                )}
                {record.type === productConstants?.VIDEO && (
                  <UploadVideo
                    value={value ? [{ url: value }] : []}
                    count={1}
                    onChange={(v) =>
                      handleFieldChange(v?.[0]?.url || "", "url", index)
                    }
                  />
                )}
                {record.type === productConstants?.DOCUMENT && (
                  <UploadFile
                    value={value ? [{ url: value }] : []}
                    count={1}
                    onChange={(v) =>
                      handleFieldChange(v?.[0]?.url || "", "url", index)
                    }
                  />
                )}

                {!record.type && (
                  <span style={{ color: "#999" }}>Select type first</span>
                )}

                {note && (
                  <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>
                    {note || ""}
                  </div>
                )}
              </div>
            );
          },
        },
        {
          width: 100,
          render: (_, __, index) => (
            <div style={{ display: "flex", gap: 8 }}>
              {index + 1 === data.length && data.length < 100 && (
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

function Variant({
  variantDetails: data,
  parentKay,
  handleChange,
  productConstants,
}) {
  const handleFieldChange = (value, fieldName, index) => {
    const newData = data?.map((item, i) => {
      if (i === index) {
        return { ...item, [fieldName]: value };
      }
      return item;
    });
    handleChange(newData, parentKay);
  };

  const handleAddRow = () => {
    if (data.length < 100) {
      handleChange(
        [
          ...data,
          {
            rati: null,
            sku: "",
            base_price: null,
            selling_price: null,
            gst_percent: null,
            discount: null,
          },
        ],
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

  // // track selected service types
  // const selectedServiceTypes = data
  //   .map((item) => item.service_type)
  //   .filter((v) => v !== undefined && v !== null);

  return (
    <Table
      bordered
      size="small"
      pagination={false}
      columns={[
        {
          width: 200,
          title: " Rati",
          dataIndex: "rati",
          render: (value, record, index) => {
            return (
              <Input
                placeholder="Enter rati"
                value={value}
                onChange={(e) =>
                  handleFieldChange(
                    Number(util.handleInteger(e.target.value)),
                    "rati",
                    index,
                  )
                }
              />
            );
          },
        },

        {
          width: 200,
          title: " Sku",
          dataIndex: "sku",
          render: (value, record, index) => {
            return (
              <Input
                placeholder="Enter sku"
                value={value}
                onChange={(e) =>
                  handleFieldChange(e.target.value, "sku", index)
                }
              />
            );
          },
        },

        {
          width: 200,
          title: " Base price",
          dataIndex: "base_price",
          render: (value, record, index) => {
            return (
              <Input
                placeholder="Enter Base price"
                value={value}
                onChange={(e) =>
                  handleFieldChange(
                    Number(util.handleInteger(e.target.value)),
                    "base_price",
                    index,
                  )
                }
              />
            );
          },
        },

        {
          width: 200,
          title: " Selling price",
          dataIndex: "selling_price",
          render: (value, record, index) => {
            return (
              <Input
                placeholder="Enter Selling price"
                value={value}
                onChange={(e) =>
                  handleFieldChange(
                    Number(util.handleInteger(e.target.value)),
                    "selling_price",
                    index,
                  )
                }
              />
            );
          },
        },

        // {
        //   width: 200,
        //   title: "  Gst percent",
        //   dataIndex: "gst_percent",
        //   render: (value, record, index) => {
        //     return (
        //       <Input
        //         placeholder="Enter Gst percent"
        //         value={value}
        //         onChange={(e) =>
        //           handleFieldChange(
        //             Number(util.handleInteger(e.target.value)),
        //             "gst_percent",
        //             index
        //           )
        //         }
        //       />
        //     );
        //   },
        // },

        {
          width: 200,
          title: "Discount",
          dataIndex: "discount",
          render: (value, record, index) => {
            return (
              <Input
                placeholder="Enter Discount"
                value={value}
                onChange={(e) =>
                  handleFieldChange(
                    Number(util.handleInteger(e.target.value)),
                    "discount",
                    index,
                  )
                }
              />
            );
          },
        },

        {
          width: 100,
          render: (_, __, index) => (
            <div style={{ display: "flex", gap: 8 }}>
              {index + 1 === data.length && data.length < 100 && (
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
