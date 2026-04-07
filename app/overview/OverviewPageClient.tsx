'use client';

import { Typography, Row, Col, Card, Spin } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { getStudents } from '@/lib/api';
import { Student } from '@/lib/types';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const { Title, Text } = Typography;

export default function OverviewPageClient() {
  const { data: students = [], isLoading } = useQuery<Student[]>({
    queryKey: ['students'],
    queryFn: () => getStudents(),
  });

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' }}>
        <Spin size="large" />
      </div>
    );
  }

  // Calculate Status Data
  const activeCount = students.filter(s => s.is_active).length;
  const inactiveCount = students.length - activeCount;
  
  const statusData = [
    { name: 'Đang học', value: activeCount, color: '#10b981' },
    { name: 'Đã nghỉ', value: inactiveCount, color: '#ef4444' },
  ];

  // Calculate Grade Data
  const gradeCounts = {
    'Xuất sắc': 0, // >= 3.6
    'Giỏi': 0,     // 3.2 <= gpa < 3.6
    'Khá': 0,      // 2.5 <= gpa < 3.2
    'Trung bình': 0 // < 2.5
  };

  students.forEach((s) => {
    const gpa = Number(s.gpa) || 0;
    if (gpa >= 3.6) gradeCounts['Xuất sắc']++;
    else if (gpa >= 3.2) gradeCounts['Giỏi']++;
    else if (gpa >= 2.5) gradeCounts['Khá']++;
    else gradeCounts['Trung bình']++;
  });

  const gradeData = [
    { name: 'Xuất sắc', 'Sinh viên': gradeCounts['Xuất sắc'], color: '#8b5cf6' },
    { name: 'Giỏi', 'Sinh viên': gradeCounts['Giỏi'], color: '#3b82f6' },
    { name: 'Khá', 'Sinh viên': gradeCounts['Khá'], color: '#f59e0b' },
    { name: 'Trung bình', 'Sinh viên': gradeCounts['Trung bình'], color: '#ef4444' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f4f7fe', padding: '32px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Title level={2} style={{ color: '#111827', marginBottom: 8, fontWeight: 700 }}>
          Tổng quan Hệ thống
        </Title>
        <Text style={{ color: '#6b7280', fontSize: 16, display: 'block', marginBottom: 32 }}>
          Thống kê dữ liệu sinh viên chi tiết
        </Text>

        <Row gutter={[24, 24]}>
          {/* Card 1: Status Pie Chart */}
          <Col xs={24} md={10}>
            <Card 
              style={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', height: '100%' }}
              styles={{ body: { padding: 24 } }}
            >
              <Title level={4} style={{ textAlign: 'center', marginBottom: 24, color: '#374151' }}>
                Trạng thái học tập
              </Title>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="99%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      itemStyle={{ fontWeight: 600 }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Col>

          {/* Card 2: Grade Bar Chart */}
          <Col xs={24} md={14}>
            <Card 
              style={{ borderRadius: 20, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', height: '100%' }}
              styles={{ body: { padding: 24 } }}
            >
              <Title level={4} style={{ textAlign: 'center', marginBottom: 24, color: '#374151' }}>
                Phân loại Học lực
              </Title>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="99%" height={300}>
                  <BarChart data={gradeData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontWeight: 600 }} padding={{ left: 20, right: 20 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontWeight: 600 }} />
                    <RechartsTooltip
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Bar dataKey="Sinh viên" radius={[8, 8, 0, 0]} maxBarSize={60}>
                      {gradeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
