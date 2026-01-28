/* eslint-disable react-hooks/exhaustive-deps */
import { Button, Row, Col, Spin, Card, message } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";
import service from "../../../services/applications";
import TinyMce from "../../../utils/TinyMce";
import util from "../../../utils/util";

const initDataMap = [
  {
    type: util.constants()?.STATIC_PAGE.TYPE.TERMS_CONDITIONS,
    title: "Terms & Condition",
    jsonContent: { heading: "Terms & Condition", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.PRIVACY_POLICY,
    title: "Privacy Policy",
    jsonContent: { heading: "Privacy Policy", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.SUPPORT,
    title: "Support",
    jsonContent: { heading: "Support", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.REFUND_POLICY,
    title: "Refund Policy",
    jsonContent: { heading: "Refund Policy", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.ASTROLOGERS_PRIVACY_POLICY,
    title: "Astrologers Privacy Policy",
    jsonContent: {
      heading: "Astrologers Privacy Policy",
      body: "Please enter data..",
    },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.ASTROLOGERS_TERMS_CONDITIONS,
    title: "Astrologers Terms & Conditions",
    jsonContent: {
      heading: "Astrologers Terms & Conditions",
      body: "Please enter data..",
    },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.ASTROLOGERS_REFUND_POLICY,
    title: "Astrologers Refund Policy",
    jsonContent: { heading: "Astrologers Refund", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.ABOUT_US,
    title: "About Us",
    jsonContent: { heading: "About Us", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.GRIEVANCE_POLICY,
    title: "Grivieance Policy",
    jsonContent: { heading: "Grivieance Policy", body: "Please enter data.." },
    iseditable: false,
  },
  {
    type: util.constants()?.STATIC_PAGE.TYPE.SHIPPING_POLICY,
    title: "Shipping Policy",
    jsonContent: { heading: "Shipping Policy", body: "Please enter data.." },
    iseditable: false,
  },
];


export default function Application() {
  const [data, setData] = useState(initDataMap.map((v) => ({ type: v.type })));
  const [dataMap, setDataMap] = useState(initDataMap);
  const [ajxRequesting, setAjxRequesting] = useState(false);
  const [applicationConstants, setApplicationConstants] = useState(
    util.constants()?.STATIC_PAGE || {}
  );

  const list = () => {
    setAjxRequesting(true);
    service
      .listApplications()
      .then((res) => {
        setData(
          initDataMap.map((v) => {
            const matched = res?.data?.find((vv) => vv.type === v.type);
            return matched
              ? {
                  type: v?.type,
                  contentType: matched?.contentType,
                  jsonContent: matched?.jsonContent,
                }
              : {
                  type: v.type,
                  contentType: 6300, // fallback default
                  jsonContent: { heading: v.title, body: v.jsonContent.body },
                };
          })
        );
      })
      .catch(() => {})
      .finally(() => setAjxRequesting(false));
  };

  useEffect(() => {
    list();
  }, []);
  console.log("data out", data);
  const handleSave = (dataToSave) => {
    console.log("dataToSave", dataToSave);
    console.log("data", data);
    setAjxRequesting(true);
    service
      .addApplications({
        type: dataToSave.type,
        contentType: dataToSave?.contentType,
        jsonContent: {
          heading:
            
            dataMap.find((vv) => vv.type === dataToSave.type)?.jsonContent
              ?.heading ||
            "",
          body: dataToSave.jsonContent?.body || "",
        },
      })
      .then((res) => {
        message.success("Data saved successfully");
        setDataMap(
          dataMap.map((vv) =>
            dataToSave.type !== vv.type
              ? { ...vv }
              : { ...vv, iseditable: false }
          )
        );
        list();
      })
      .catch((err) => {
        const errMsg =
          typeof err.message === "object"
            ? err.message[Object.keys(err.message)[0]]
            : err.message;
        message.error(errMsg);
      })
      .finally(() => {
        setAjxRequesting(false);
      });
  };

  console.log("applicationConstants", data);

  return (
    <Spin
      spinning={ajxRequesting}
      indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />}
    >
      <Row gutter={[12, 12]} style={{ height: "80vh", overflow: "auto" }}>
        {dataMap?.map((val, i) => (
          <Col span={12} key={i}>
            <Card
              title={val.title}
              size="small"
              extra={
                !val.iseditable ? (
                  <Button
                    type="primary"
                    size="small"
                    onClick={() =>
                      setDataMap(
                        dataMap.map((vv, ii) =>
                          i !== ii ? { ...vv } : { ...vv, iseditable: true }
                        )
                      )
                    }
                  >
                    {" "}
                    Edit{" "}
                  </Button>
                ) : (
                  <Row gutter={6}>
                    <Col>
                      <Button
                        type="primary"
                        size="small"
                        danger
                        onClick={() => {
                          list();
                          setDataMap(
                            dataMap.map((vv, ii) =>
                              i !== ii
                                ? { ...vv }
                                : { ...vv, iseditable: false }
                            )
                          );
                        }}
                      >
                        {" "}
                        Cancel{" "}
                      </Button>
                    </Col>
                    <Col>
                      <Button
                        type="primary"
                        size="small"
                        onClick={() => {
                          handleSave(
                            data?.find((vv, ii) => vv.type === val.type)
                          );
                        }}
                      >
                        {" "}
                        Save{" "}
                      </Button>
                    </Col>
                  </Row>
                )
              }
            >
              <TinyMce
                disable={!val.iseditable}
                value={
                  data?.find((vv) => vv.type === val.type)?.jsonContent?.body
                }
                onChange={(v) => {
                  data[i] = {
                    ...data[i],
                    jsonContent: {
                      ...data[i]?.jsonContent,
                      body: v,
                    },
                  };
                }}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </Spin>
  );
}
