import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AntdRegistry from "./providers/AntdRegistry";
import ReactQueryProvider from "./providers/ReactQueryProvider";
import ReduxProvider from "./providers/ReduxProvider";
import MainLayout from "./components/MainLayout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quản lý Sinh viên",
  description: "Hệ thống quản lý thông tin sinh viên và môn học",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full`}>
      <body style={{ margin: 0, padding: 0, minHeight: "100vh" }}>
        <ReduxProvider>
          <ReactQueryProvider>
            <AntdRegistry>
              <MainLayout>{children}</MainLayout>
            </AntdRegistry>
          </ReactQueryProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
