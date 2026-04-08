import React, { useState } from 'react';
import {
  Drawer,
  Descriptions,
  Avatar,
  Statistic,
  Row,
  Col,
  Space,
  Typography,
  Tag,
  Spin,
  Button
} from 'antd';
import {
  MailOutlined,
  IdcardOutlined,
  BookOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { Student, Subject } from '@/lib/types';
import { getStudentSubjects } from '@/lib/api';
import SubjectsTable from './SubjectsTable';
import GpaTag from './GpaTag';
import dayjs from 'dayjs';
import SubjectModal from './SubjectModal';

const { Title, Text } = Typography;

interface StudentDrawerProps {
  student: Student | null;
  open: boolean;
  onClose: () => void;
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

export default function StudentDrawer({ student, open, onClose }: StudentDrawerProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const { data: subjects = [], isLoading } = useQuery({
    queryKey: ['students', student?.id, 'subjects'],
    queryFn: () => getStudentSubjects(student!.id),
    enabled: !!student?.id && open,
  });

  if (!student) return null;

  const avgProcess = subjects.length > 0
    ? subjects.reduce((s, sub) => s + Number(sub.process_grade || 0), 0) / subjects.length
    : 0;
  
  const avgFinal = subjects.length > 0
    ? subjects.reduce((s, sub) => s + Number(sub.final_grade || 0), 0) / subjects.length
    : 0;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width={680}
      title={
        <Space align="center" size={14}>
          <Avatar
            size={44}
            style={{
              backgroundColor: getAvatarColor(student.full_name),
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            {getInitials(student.full_name)}
          </Avatar>
          <div>
            <Title level={5} style={{ margin: 0, lineHeight: 1.3 }}>
              {student.full_name}
            </Title>
            <Space>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {student.student_code}
              </Text>
              {student.is_active ? (
                <Tag color="success" icon={<CheckCircleOutlined />}>Hoạt động</Tag>
              ) : (
                <Tag color="error" icon={<CloseCircleOutlined />}>Không HĐ</Tag>
              )}
            </Space>
          </div>
        </Space>
      }
      styles={{
        header: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          borderBottom: 'none',
        },
        body: { padding: '24px', backgroundColor: '#f8f9ff' },
      }}
    >
      {/* Stats */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <div
            style={{
              background: '#fff',
              borderRadius: 12,
              padding: '16px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            <Statistic
              title="GPA"
              value={student.gpa}
              precision={2}
              styles={{ content: { color: '#7c3aed', fontWeight: 700 } }}
            />
            <GpaTag gpa={student.gpa || 0} />
          </div>
        </Col>
        <Col span={8}>
          <div
            style={{
              background: '#fff',
              borderRadius: 12,
              padding: '16px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            <Statistic
              title="ĐTB Quá trình"
              value={avgProcess}
              precision={2}
              styles={{ content: { color: '#0ea5e9', fontWeight: 700 } }}
            />
          </div>
        </Col>
        <Col span={8}>
          <div
            style={{
              background: '#fff',
              borderRadius: 12,
              padding: '16px',
              textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            <Statistic
              title="ĐTB Cuối kỳ"
              value={avgFinal}
              precision={2}
              styles={{ content: { color: '#10b981', fontWeight: 700 } }}
            />
          </div>
        </Col>
      </Row>

      {/* Info */}
      <div
        style={{
          background: '#fff',
          borderRadius: 12,
          padding: '20px',
          marginBottom: 24,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <Descriptions column={1} size="small" colon={false} styles={{ label: { width: 140 } }}>
          <Descriptions.Item
            label={
              <Space>
                <MailOutlined style={{ color: '#7c3aed' }} />
                <Text type="secondary">Email</Text>
              </Space>
            }
          >
            {student.email}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <Space>
                <IdcardOutlined style={{ color: '#0ea5e9' }} />
                <Text type="secondary">CCCD / CMND</Text>
              </Space>
            }
          >
            {student.id_number || '—'}
          </Descriptions.Item>
          <Descriptions.Item
            label={
              <Space>
                <CalendarOutlined style={{ color: '#10b981' }} />
                <Text type="secondary">Ngày sinh</Text>
              </Space>
            }
          >
            {student.birth_date ? dayjs(student.birth_date).format('DD/MM/YYYY') : '—'}
          </Descriptions.Item>
        </Descriptions>
      </div>

      {/* Subjects */}
      <div
        style={{
          background: '#fff',
          borderRadius: 12,
          padding: '20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        <Row align="middle" justify="space-between" style={{ marginBottom: 12 }}>
          <Col>
            <Space align="center">
              <BookOutlined style={{ color: '#7c3aed', fontSize: 16 }} />
              <Title level={5} style={{ margin: 0 }}>
                Các môn học ({subjects.length} môn)
              </Title>
            </Space>
          </Col>
          <Col>
            <Button
              type="primary"
              size="small"
              icon={<PlusOutlined />}
              onClick={() => {
                setSelectedSubject(null);
                setModalOpen(true);
              }}
            >
              Thêm môn
            </Button>
          </Col>
        </Row>
        
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: 20 }}>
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
      </div>

      <SubjectModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        subject={selectedSubject}
        studentId={student.id}
      />
    </Drawer>
  );
}
