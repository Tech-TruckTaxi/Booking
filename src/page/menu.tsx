import React, { useState, useEffect, useRef, useCallback } from "react";
import "../style/menu.css";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PaperClipOutlined,
  PieChartOutlined,
  UserOutlined,
  LogoutOutlined,
  CustomerServiceOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import {
  Button,
  Layout,
  Menu,
  Dropdown,
  Tooltip,
  message,
  notification,
  theme,
} from "antd";
import { useNavigate } from "react-router-dom";
import { Ticket } from "lucide-react";

const { Sider } = Layout;

interface MenubarProps {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}

const Menubar: React.FC<MenubarProps> = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();
  const { token } = theme.useToken();

  const openedTabRefs = useRef<Record<string, Window | null>>({});
  const [openedTabs, setOpenedTabs] = useState<Record<string, boolean>>(() =>
    JSON.parse(localStorage.getItem("openedTabs") || "{}")
  );

  const handleTabClose = (key: string) => {
    delete openedTabRefs.current[key];
    setOpenedTabs((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
    localStorage.removeItem(`tab-lock-${key}`);
  };

  useEffect(() => {
    localStorage.setItem("openedTabs", JSON.stringify(openedTabs));
  }, [openedTabs]);

  const openNewTab = useCallback((route: string, key: string) => {
    const alreadyOpen = localStorage.getItem(`tab-lock-${key}`) === "true";

    if (alreadyOpen) {
      notification.error({
        message: "Tab Already Open",
        description: `${key} is already open in another tab.`,
        icon: <ExclamationCircleOutlined style={{ color: "#faad14" }} />,
        placement: "topRight",
      });
      return;
    }

    const tabWindow = window.open(
      `${window.location.origin}${route}`,
      "_blank"
    );

    if (tabWindow) {
      openedTabRefs.current[key] = tabWindow;
      setOpenedTabs((prev) => ({ ...prev, [key]: true }));
      localStorage.setItem(`tab-lock-${key}`, "true");

      const check = setInterval(() => {
        if (tabWindow.closed) {
          clearInterval(check);
          handleTabClose(key);
        }
      }, 1000);
    }
  }, []);

  const handleMenuClick = ({ key }: { key: string }) => {
    switch (key) {
      case "1":
        openNewTab("/dashboard", "dashboard");
        break;
      case "2":
        openNewTab("/booking", "booking");
        break;
      case "3":
        openNewTab("/driveratendance", "driver-attendance");
        break;
      case "4":
        openNewTab("/attachment", "attachment");
        break;
      case "5":
        openNewTab("/drivercall", "drivercall");
        break;
    }
  };

  const handleLogout = () => {
    localStorage.setItem("force-logout", Date.now().toString());
    localStorage.removeItem("isLoggedIn");
    localStorage.clear();

    Object.values(openedTabRefs.current).forEach(
      (tab) => tab && !tab.closed && tab.close()
    );

    message.success("Logged out successfully!");
    navigate("/login");
  };

const items = [
  { key: "1", icon: <PieChartOutlined />, label: <strong>Dashboard</strong> },
  { key: "2", icon: <Ticket size={19} />, label: <strong>Booking</strong> },
  { key: "3", icon: <UserOutlined />, label: <strong>Driver Attendance</strong> },
  { key: "4", icon: <PaperClipOutlined />, label: <strong>Attachment Enquiry</strong> },
  { key: "5", icon: <CustomerServiceOutlined />, label: <strong>Driver Call</strong> },
];


  return (
    <Sider
      collapsed={collapsed}
      width={200}
      theme="dark"
      trigger={null}
      collapsible
      style={{ position: "fixed", height: "100vh", left: 0, background: '#884399' }}
    >
      <div style={{ height: 64, display: "flex", alignItems: "center" }}>
        <Button
          type="text"
          onClick={() => setCollapsed(!collapsed)}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          style={{ color: "#fff" }}
        />
      </div>

      <Menu
        mode="inline"
        theme="dark"
        style={{background:"#884399"}}
        inlineCollapsed={collapsed}
        items={items}
        onClick={handleMenuClick}
      />
    </Sider>
  );
};

export default Menubar;
