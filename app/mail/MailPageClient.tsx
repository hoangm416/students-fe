'use client';

import React, { useState } from 'react';
import { Typography, Row, Col, Card, List, Avatar, Input, Button, Form, message, Spin, Empty } from 'antd';
import { SendOutlined, MailOutlined, UserOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { getStudents } from '@/lib/api';
import { Student } from '@/lib/types';

const { Title, Text } = Typography;
const { TextArea } = Input;

function getAvatarColor(name: string): string {
  if (!name) return '#7c3aed';
  const colors = ['#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
  return colors[name.charCodeAt(0) % colors.length];
}

function getInitials(name: string): string {
  if (!name) return 'SV';
  return name.split(' ').filter(Boolean).map((n) => n[0]).slice(-2).join('').toUpperCase();
}

export default function MailPageClient() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [form] = Form.useForm();
  const [sending, setSending] = useState(false);

  const { data: students = [], isLoading } = useQuery<Student[]>({
    queryKey: ['students'],
    queryFn: () => getStudents(),
  });

  const handleSendEmail = () => {
    if (!selectedStudent) {
      message.warning('Vui lòng chọn một sinh viên để gửi email!');
      return;
    }

    setSending(true);
    // Simulate API request delay
    setTimeout(() => {
      message.success(`Đã gửi email thành công tới ${selectedStudent.email}`);
      setSending(false);
      form.resetFields();
    }, 1000);
  };

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f4f7fe' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f4f7fe', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Title level={2} style={{ color: '#111827', marginBottom: 8, fontWeight: 700 }}>
          Gửi Email Cập Nhật
        </Title>
        <Text style={{ color: '#6b7280', fontSize: 16, display: 'block', marginBottom: 32 }}>
          Gửi thông báo, kết quả học tập cho sinh viên
        </Text>

        <Row gutter={[24, 24]}>
          {/* Left Column: Student List */}
          <Col xs={24} lg={8}>
            <Card 
              style={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', height: '600px', display: 'flex', flexDirection: 'column' }}
              styles={{ body: { padding: '24px 0', flex: 1, overflowY: 'auto' } }}
            >
              <div style={{ padding: '0 24px', marginBottom: 16 }}>
                <Input 
                  prefix={<UserOutlined style={{ color: '#9ca3af' }} />} 
                  placeholder="Tìm kiếm sinh viên..." 
                  size="large"
                  style={{ borderRadius: 12 }}
                />
              </div>
              <List
                itemLayout="horizontal"
                dataSource={students}
                renderItem={(student) => (
                  <List.Item
                    onClick={() => setSelectedStudent(student)}
                    style={{ 
                      padding: '16px 24px', 
                      cursor: 'pointer',
                      background: selectedStudent?.id === student.id ? '#f3f4f6' : 'transparent',
                      borderLeft: selectedStudent?.id === student.id ? '4px solid #3b82f6' : '4px solid transparent',
                      transition: 'all 0.2s'
                    }}
                    className="student-list-item"
                  >
                    <List.Item.Meta
                      avatar={
                        <Avatar
                          size={48}
                          style={{ backgroundColor: getAvatarColor(student.full_name), fontWeight: 700 }}
                        >
                          {getInitials(student.full_name)}
                        </Avatar>
                      }
                      title={<span style={{ fontWeight: 600, color: '#1f2937' }}>{student.full_name}</span>}
                      description={<span style={{ color: '#6b7280' }}>{student.email}</span>}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>

          {/* Right Column: Compose Email */}
          <Col xs={24} lg={16}>
            <Card 
              style={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', height: '600px' }}
              styles={{ body: { padding: 32 } }}
            >
              {selectedStudent ? (
                <>
                  <div style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 16 }}>
                    <Avatar
                      size={64}
                      style={{ backgroundColor: getAvatarColor(selectedStudent.full_name), fontWeight: 700, fontSize: 24 }}
                    >
                      {getInitials(selectedStudent.full_name)}
                    </Avatar>
                    <div>
                      <Title level={4} style={{ margin: 0, color: '#1f2937', fontWeight: 700 }}>{selectedStudent.full_name}</Title>
                      <Text style={{ color: '#6b7280', fontSize: 15 }}>
                        <MailOutlined style={{ marginRight: 8 }} />
                        {selectedStudent.email}
                      </Text>
                    </div>
                  </div>

                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSendEmail}
                  >
                    <Form.Item
                      name="subject"
                      label={<span style={{ fontWeight: 600, color: '#374151' }}>Chủ đề</span>}
                      rules={[{ required: true, message: 'Vui lòng nhập chủ đề email' }]}
                    >
                      <Input size="large" placeholder="Nhập chủ đề..." style={{ borderRadius: 8 }} />
                    </Form.Item>

                    <Form.Item
                      name="content"
                      label={<span style={{ fontWeight: 600, color: '#374151' }}>Nội dung</span>}
                      rules={[{ required: true, message: 'Vui lòng nhập nội dung email' }]}
                    >
                      <TextArea 
                        rows={8} 
                        placeholder="Soạn nội dung email ở đây..." 
                        style={{ borderRadius: 8, resize: 'none' }} 
                      />
                    </Form.Item>

                    <Form.Item style={{ marginTop: 32 }}>
                      <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        icon={<SendOutlined />}
                        loading={sending}
                        style={{
                          background: '#3b82f6',
                          borderColor: '#3b82f6',
                          borderRadius: 8,
                          fontWeight: 600,
                          padding: '0 32px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        Gửi Email
                      </Button>
                    </Form.Item>
                  </Form>
                </>
              ) : (
                <div style={{ height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Empty 
                    description={<span style={{ color: '#9ca3af', fontSize: 16 }}>Vui lòng chọn một sinh viên từ danh sách để gửi email</span>} 
                    image={Empty.PRESENTED_IMAGE_SIMPLE} 
                  />
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </div>

      <style>{`
        .student-list-item:hover {
          background-color: #f9fafb !important;
        }
      `}</style>
    </div>
  );
}
