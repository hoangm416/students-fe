'use client';

import React, { useState } from 'react';
import {
  Descriptions,
  Avatar,
  Statistic,
  Row,
  Col,
  Space,
  Typography,
  Tag,
  Spin,
  Button,
  Card,
  Result
} from 'antd';
import {
  MailOutlined,
  IdcardOutlined,
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  PlusOutlined,
  ArrowLeftOutlined
} from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Subject } from '@/lib/types';
import { getStudent, getStudentSubjects } from '@/lib/api';
import SubjectsTable from '../../components/SubjectsTable';
import dayjs from 'dayjs';
import SubjectModal from '../../components/SubjectModal';
import { useRouter } from 'next/navigation';

const { Title, Text } = Typography;

interface StudentDetailsProps {
  studentId: number;
}

function getAvatarColor(name: string): string {
  if (!name) return '#7c3aed';
  const colors = ['#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function getInitials(name: string): string {
  if (!name) return 'SV';
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(-2)
    .join('')
    .toUpperCase();
}

export default function StudentDetailsClient({ studentId }: StudentDetailsProps) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const { data: student, isLoading: isStudentLoading, isError } = useQuery({
    queryKey: ['student', studentId],
    queryFn: () => getStudent(studentId),
  });

  const { data: subjects = [], isLoading: isSubjectsLoading } = useQuery({
    queryKey: ['students', studentId, 'subjects'],
    queryFn: () => getStudentSubjects(studentId),
    enabled: !!studentId,
  });

  if (isStudentLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f4f7fe' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (isError || !student) {
    return (
      <div style={{ minHeight: '100vh', background: '#f4f7fe', padding: '32px 24px' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/students')} style={{ marginBottom: 24 }}>Quay lại danh sách</Button>
        <Result
          status="404"
          title="Không tìm thấy"
          subTitle="Hồ sơ sinh viên này không tồn tại hoặc đã bị xoá."
        />
      </div>
    );
  }

  const avgProcess = subjects.length > 0
    ? subjects.reduce((s, sub) => s + Number(sub.process_grade || 0), 0) / subjects.length
    : 0;
  
  const avgFinal = subjects.length > 0
    ? subjects.reduce((s, sub) => s + Number(sub.final_grade || 0), 0) / subjects.length
    : 0;

  return (
    <div style={{ minHeight: '100vh', background: '#f4f7fe', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ marginBottom: 24 }}>
          <Button 
            icon={<ArrowLeftOutlined />} 
            onClick={() => router.push('/students')} 
            style={{ borderRadius: 8, borderColor: '#d1d5db', color: '#4b5563' }}
          >
            Quay lại danh sách
          </Button>
        </div>

        {/* Profile Card */}
        <Card 
          style={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', marginBottom: 24 }}
          styles={{ body: { padding: 0 } }}
        >
          <div style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: -40 }}>
              <Space align="end" size={24}>
                <Avatar
                  size={100}
                  style={{
                    backgroundColor: getAvatarColor(student.full_name),
                    fontWeight: 700,
                    fontSize: 32,
                    border: '4px solid #fff',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                  }}
                >
                  {getInitials(student.full_name)}
                </Avatar>
                <div style={{ paddingBottom: 8 }}>
                  <Title level={2} style={{ margin: 0, fontWeight: 700 }}>
                    {student.full_name}
                  </Title>
                  <Space align="center" style={{ marginTop: 4 }}>
                    <Text type="secondary" style={{ fontSize: 16 }}>
                      {student.student_code}
                    </Text>
                    <span style={{ color: '#d1d5db' }}>|</span>
                    {student.is_active ? (
                      <Tag color="success" icon={<CheckCircleOutlined />}>Đang hoạt động</Tag>
                    ) : (
                      <Tag color="error" icon={<CloseCircleOutlined />}>Đã nghỉ</Tag>
                    )}
                  </Space>
                </div>
              </Space>
            </div>

            <Row gutter={24} style={{ marginTop: 32 }}>
              <Col xs={24} lg={16}>
                <Descriptions column={2} size="middle" colon={false} styles={{ label: { color: '#6b7280' } }}>
                  <Descriptions.Item
                    label={
                      <Space>
                        <MailOutlined style={{ color: '#7c3aed' }} />
                        <span>Email</span>
                      </Space>
                    }
                  >
                    <span style={{ fontWeight: 500 }}>{student.email}</span>
                  </Descriptions.Item>
                  <Descriptions.Item
                    label={
                      <Space>
                        <IdcardOutlined style={{ color: '#0ea5e9' }} />
                        <span>CCCD / CMND</span>
                      </Space>
                    }
                  >
                    <span style={{ fontWeight: 500 }}>{student.id_number || '—'}</span>
                  </Descriptions.Item>
                  <Descriptions.Item
                    label={
                      <Space>
                        <CalendarOutlined style={{ color: '#10b981' }} />
                        <span>Ngày sinh</span>
                      </Space>
                    }
                  >
                    <span style={{ fontWeight: 500 }}>{student.birth_date ? dayjs(student.birth_date).format('DD/MM/YYYY') : '—'}</span>
                  </Descriptions.Item>
                </Descriptions>
              </Col>
              <Col xs={24} lg={8}>
                <Row gutter={16}>
                  <Col span={12}>
                    <Statistic
                      title="GPA"
                      value={student.gpa}
                      precision={2}
                      styles={{ content: { color: '#7c3aed', fontWeight: 700 } }}
                    />
                  </Col>
                  <Col span={12}>
                    <Statistic
                      title="Số môn học"
                      value={subjects.length}
                      styles={{ content: { fontWeight: 700 } }}
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Subjects Card */}
        <Card 
          style={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
          styles={{ body: { padding: 32 } }}
        >
          <Row align="middle" justify="space-between" style={{ marginBottom: 24 }}>
            <Col>
              <Space align="center" size={12}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: '#7c3aed15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BookOutlined style={{ color: '#7c3aed', fontSize: 20 }} />
                </div>
                <div>
                  <Title level={4} style={{ margin: 0, fontWeight: 700 }}>Kết quả học tập</Title>
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    ĐTB Quá trình: <strong style={{ color: '#0ea5e9' }}>{avgProcess.toFixed(2)}</strong> | ĐTB Cuối kỳ: <strong style={{ color: '#10b981' }}>{avgFinal.toFixed(2)}</strong>
                  </Text>
                </div>
              </Space>
            </Col>
            <Col>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                style={{ borderRadius: 8, fontWeight: 600 }}
                onClick={() => {
                  setSelectedSubject(null);
                  setModalOpen(true);
                }}
              >
                Thêm Lớp học
              </Button>
            </Col>
          </Row>
          
          {isSubjectsLoading ? (
            <div style={{ textAlign: 'center', padding: 40 }}>
              <Spin />
            </div>
          ) : (
            <SubjectsTable 
              subjects={subjects} 
              studentId={student.id} 
              onEdit={(subject) => {
                setSelectedSubject(subject);
                setModalOpen(true);
              }} 
            />
          )}
        </Card>
      </div>

      <SubjectModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        subject={selectedSubject}
        studentId={student.id}
      />
    </div>
  );
}
