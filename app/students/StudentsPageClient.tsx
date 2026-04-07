'use client';

import React, { useState } from 'react';
import {
  Table,
  Button,
  Space,
  Avatar,
  Typography,
  Card,
  Row,
  Col,
  Tag,
  Tooltip,
  Popconfirm,
  message
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  TeamOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Student } from '@/lib/types';
import { getStudents, deleteStudent } from '@/lib/api';
import GpaTag from '../components/GpaTag';
import StudentDrawer from '../components/StudentDrawer';
import StudentModal from '../components/StudentModal';

const { Title, Text } = Typography;

function getAvatarColor(name: string): string {
  if (!name) return '#7c3aed';
  const colors = ['#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
  return colors[name.charCodeAt(0) % colors.length];
}

function getInitials(name: string): string {
  if (!name) return 'SV';
  return name.split(' ').filter(Boolean).map((n) => n[0]).slice(-2).join('').toUpperCase();
}

export default function StudentsPageClient() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;
  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['students'],
    queryFn: () => getStudents(),
  });

  const students = (data as Student[]) || [];
  
  const displayStudents = students.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const displayTotal = students.length;

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteStudent(id),
    onSuccess: () => {
      message.success('Xoá sinh viên thành công!');
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
    onError: (error: any) => {
      message.error(error?.response?.data?.message || 'Có lỗi xảy ra!');
    }
  });

  const handleDelete = (id: number) => {
    deleteMutation.mutate(id);
  };

  const columns: ColumnsType<Student> = [
    {
      title: 'Sinh viên',
      key: 'student',
      render: (_, record) => (
        <Space>
          <Avatar
            size={40}
            style={{ backgroundColor: getAvatarColor(record.full_name), fontWeight: 700 }}
          >
            {getInitials(record.full_name)}
          </Avatar>
          <div>
            <div style={{ fontWeight: 600, color: '#1a1a2e', lineHeight: 1.4 }}>
              {record.full_name}
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.email}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Mã SV',
      dataIndex: 'student_code',
      key: 'student_code',
      render: (code: string) => code
    },
    {
      title: 'Trạng thái',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (isActive: boolean) => (
        isActive ? <Tag color="success" icon={<CheckCircleOutlined />}>Hoạt động</Tag> : <Tag color="error" icon={<CloseCircleOutlined />}>Đã nghỉ</Tag>
      ),
    },
    {
      title: 'GPA',
      dataIndex: 'gpa',
      key: 'gpa',
      render: (gpa: number) => <GpaTag gpa={gpa || 0} />,
    },
    {
      title: 'Thao tác',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="Xem chi tiết">
            <Button
              type="primary"
              icon={<EyeOutlined />}
              size="middle"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: 8,
              }}
              onClick={() => {
                setSelectedStudent(record);
                setDrawerOpen(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button
              icon={<EditOutlined />}
              size="middle"
              onClick={() => {
                setSelectedStudent(record);
                setModalOpen(true);
              }}
              style={{ borderRadius: 8 }}
            />
          </Tooltip>
          <Tooltip title="Xoá">
            <Popconfirm
              title="Bạn có chắc chắn muốn xoá sinh viên này?"
              onConfirm={() => handleDelete(record.id)}
              okText="Có"
              cancelText="Không"
              okButtonProps={{ danger: true }}
            >
              <Button danger icon={<DeleteOutlined />} size="middle" style={{ borderRadius: 8 }} />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fe",
        padding: "32px 24px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header & Stats Banner */}
        <Row
          align="middle"
          justify="space-between"
          style={{ marginBottom: 32 }}
        >
          <Col>
            <Title
              level={1}
              style={{ margin: 0, fontSize: 36 }}
            >
              Quản lý Sinh viên
            </Title>
            <Text style={{ fontSize: 15 }}>
              Hệ thống quản lý thông tin do admin điều hành
            </Text>
          </Col>
          <Col>
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              style={{
                background: "#10b981",
                borderColor: "#10b981",
                borderRadius: 12,
                fontWeight: 600,
                boxShadow: "0 4px 14px rgba(16, 185, 129, 0.4)",
              }}
              onClick={() => {
                setSelectedStudent(null);
                setModalOpen(true);
              }}
            >
              Thêm Sinh viên
            </Button>
          </Col>
        </Row>

        <Row gutter={16} style={{ marginBottom: 28 }}>
          <Col xs={12} sm={8}>
            <Card
              style={{
                borderRadius: 16,
                border: "none",
                background: "#D3D3D3",
              }}
              styles={{ body: { padding: 20 } }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "#7c3aed22",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    color: "#7c3aed",
                  }}
                >
                  <TeamOutlined />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    {displayTotal}
                  </div>
                  <div style={{ fontSize: 14 }}>
                    Tổng sinh viên
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={8}>
            <Card
              style={{
                borderRadius: 16,
                border: "none",
                background: "#D3D3D3",
              }}
              styles={{ body: { padding: 20 } }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "#10b98122",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    color: "#10b981",
                  }}
                >
                  <CheckCircleOutlined />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    {students.filter((s: Student) => s.is_active).length}
                  </div>
                  <div style={{ fontSize: 14 }}>
                    Đang hoạt động
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={12} sm={8}>
            <Card
              style={{
                borderRadius: 16,
                border: "none",
                background: "#D3D3D3",
              }}
              styles={{ body: { padding: 20 } }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "#f59e0b22",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    color: "#f59e0b",
                  }}
                >
                  <TrophyOutlined />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    {students.filter((s: Student) => s.gpa >= 3.6).length}
                  </div>
                  <div style={{ fontSize: 14 }}>
                    Xuất sắc (GPA ≥ 3.6)
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Table Card */}
        <Card
          style={{
            borderRadius: 20,
            border: "none",
            background: "rgba(255,255,255,0.97)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}
          styles={{ body: { padding: 28 } }}
        >
          <Table<Student>
            columns={columns}
            dataSource={displayStudents}
            rowKey="id"
            loading={isLoading}
            pagination={{
              current: currentPage,
              pageSize: pageSize,
              total: displayTotal,
              onChange: (page) => setCurrentPage(page),
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} trong ${total} sinh viên`,
              showSizeChanger: false,
            }}
            locale={{
              emptyText: isError
                ? "Không thể tải dữ liệu"
                : "Chưa có sinh viên nào",
            }}
            rowClassName={() => "student-row"}
          />
        </Card>
      </div>

      <StudentDrawer
        student={selectedStudent}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      <StudentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        student={selectedStudent}
      />

      <style>{`
        .student-row:hover td {
          background: #f5f0ff !important;
          transition: background 0.2s;
        }
      `}</style>
    </div>
  );
}
