"use client";

import React, { useState } from "react";
import { Layout, Menu, Typography } from "antd";
import {
  DashboardOutlined,
  TeamOutlined,
  MailOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { useRouter, usePathname } from "next/navigation";

const { Sider, Content } = Layout;
const { Title } = Typography;

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    {
      key: "/overview",
      icon: <DashboardOutlined />,
      label: "Tổng quan",
    },
    {
      key: "/students",
      icon: <TeamOutlined />,
      label: "Quản lý Sinh viên",
    },
    {
      key: "/mail",
      icon: <MailOutlined />,
      label: "Gửi Email",
    },
    {
      key: "/score",
      icon: <TrophyOutlined />,
      label: "Quản lý Tỷ số",
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        theme="dark"
        style={{
          background: "#16213e",
        }}
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <Title
            level={4}
            style={{
              color: "#fff",
              margin: 0,
              fontWeight: 700,
              display: collapsed ? "none" : "block",
            }}
          >
            HUST Education
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
          onClick={({ key }) => router.push(key)}
          style={{ background: "transparent" }}
        />
      </Sider>
      <Layout>
        <Content style={{ margin: 0, padding: 0 }}>{children}</Content>
      </Layout>
    </Layout>
  );
}
