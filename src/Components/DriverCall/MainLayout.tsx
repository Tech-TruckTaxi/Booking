import React, { useState } from "react";
import { Layout } from "antd";
import Menubar from "../../page/menu";
import { Outlet } from "react-router-dom";

const { Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh", overflow: "hidden" }}>
      <Menubar collapsed={collapsed} setCollapsed={setCollapsed} />

      <Layout
        style={{
          marginLeft: collapsed ? 80 : 200,
          height: "100vh",
          overflow: "hidden",
          transition: "margin-left 0.3s ease",
        }}
      >
        <Content
          style={{
            padding: "16px",
            height: "100%",
            overflowY: "auto",
            background: "#f4f6fa",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
