import React, { useState } from "react";
import { Row, Col, Layout, theme, Button, Flex, Typography } from "antd";
import { Routes, Route } from "react-router-dom";
import Menu from "./Menu";
import routes from "./route";
import Breadcrumb from "./Breadcrumb";
import Error404 from "../pages/errors/Error404";
import Top from "./Top";
import { Logo, LogoSmall, MenuFold } from "../components/svgIcons";
import { Link } from "react-router-dom";
import ChangePassword from "../pages/changePass";

const newRoutes = [];
function convertMultiToSingle(arr, prevBaseUrl = "") {
  arr.forEach((v) => {
    if (v.children) {
      convertMultiToSingle(v.children, prevBaseUrl + v.url);
    } else {
      newRoutes.push({ ...v, url: prevBaseUrl + v.url });
    }
  });
}
convertMultiToSingle([...routes]);

export default function MyLayout() {
    const Footer = Layout.Footer;  
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const { Text, Link } = Typography;

  return (
    <>
      <Layout>
        <Layout.Sider
          width={250}
          style={{ overflow: "auto", padding: 0, background: "#1C3A70" }}
          collapsible={false}
          collapsed={collapsed}
        >
          <Layout.Header
            style={{
              padding: 0,
              background: colorBgContainer,
              textAlign: "center",
            }}
          >
            {/* <Link to="/"> {collapsed ? <LogoSmall /> : <Logo />} </Link> */}
            <Link to="/">
              {" "}
              {collapsed ? (
                <img
                  style={{ paddingTop: "10px", objectFit: "contain" }}
                  height={48}
                  width={60}
                  src="/logo.png"
                />
              ) : (
                <img
                  style={{ paddingTop: "12px", height: "auto", width: "50px" }}
                  src="/logo.png"
                />
              )}{" "}
            </Link>
          </Layout.Header>
          <Menu />
        </Layout.Sider>
        <Layout>
          <Layout.Header
            style={{
              paddingLeft: "10px",
              paddingRight: "10px",
              background: colorBgContainer,
            }}
          >
            <Row>
              <Col span={24}>
                <Row justify="space-between" align="middle">
                  <Col span={4}>
                    <Button
                      size="small"
                      type="text"
                      icon={<MenuFold />}
                      onClick={() => setCollapsed(!collapsed)}
                    />
                  </Col>
                  <Col span={20}>
                    <Top />
                  </Col>
                </Row>
              </Col>
            </Row>
          </Layout.Header>
          <Layout.Content style={{ padding: 24 }}>
            <Routes>
              {newRoutes.map((v) => (
                <Route path={v.url} key={v.url} element={<v.component />} />
              ))}
              <Route path={"*"} element={<Error404 />} />
              <Route path={"/password"} element={<ChangePassword />} />
            </Routes>
          </Layout.Content>
          <Footer
            style={{
              textAlign: "center",
              position: "sticky",
              bacground: "white",
              bottom: 0,
              zIndex: "99999999999999999",
              padding: "7px",
            }}
          >
            © {new Date().getFullYear()} All rights reserved. Developed by
            Nexthikes IT Solutions.
          </Footer>
        </Layout>
      </Layout>
    </>
  );
}
