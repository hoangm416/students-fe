'use client';

import React from 'react';
import { Table, Tag, Progress, Space, Button, Tooltip, Popconfirm, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteStudentSubject } from '@/lib/api';
import { Subject } from '@/lib/types';

interface SubjectsTableProps {
  subjects: Subject[];
  studentId: number;
  onEdit: (subject: Subject) => void;
}

const letterGradeColor: Record<string, string> = {
  'A+': '#52c41a',
  'A': '#52c41a',
  'B+': '#1677ff',
  'B': '#4096ff',
  'C+': '#faad14',
  'C': '#ffc53d',
  'D+': '#800080',
  'D': '#E4A0F7',
  'F': '#cf1322',
};

export default function SubjectsTable({ subjects, studentId, onEdit }: SubjectsTableProps) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: (subjectId: number) => deleteStudentSubject(studentId, subjectId),
    onSuccess: () => {
      message.success('Xoá môn học thành công!');
      queryClient.invalidateQueries({ queryKey: ['students', studentId, 'subjects'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
    onError: (error: any) => {
      message.error(error?.response?.data?.message || 'Có lỗi xảy ra!');
    }
  });

  const handleDelete = (id: number) => {
    deleteMutation.mutate(id);
  };

  const columns: ColumnsType<Subject> = [
    {
      title: 'Môn học',
      dataIndex: 'subject_name',
      key: 'subject_name',
      render: (text: string) => (
        <span style={{ fontWeight: 600, color: '#1a1a2e' }}>{text}</span>
      ),
    },
    {
      title: 'Điểm quá trình',
      dataIndex: 'process_grade',
      key: 'process_grade',
      align: 'center',
      render: (grade: number) => (
        <div>
          <Progress
            percent={(grade || 0) * 10}
            size="small"
            showInfo={false}
            strokeColor={grade >= 8 ? '#52c41a' : grade >= 6 ? '#faad14' : '#f5222d'}
            style={{ marginBottom: 4 }}
          />
          <span style={{ fontWeight: 600, fontSize: 14 }}>{Number(grade||0).toFixed(1)}</span>
        </div>
      ),
    },
    {
      title: 'Điểm cuối kỳ',
      dataIndex: 'final_grade',
      key: 'final_grade',
      align: 'center',
      render: (grade: number) => (
        <div>
          <Progress
            percent={(grade || 0) * 10}
            size="small"
            showInfo={false}
            strokeColor={grade >= 8 ? '#52c41a' : grade >= 6 ? '#faad14' : '#f5222d'}
            style={{ marginBottom: 4 }}
          />
          <span style={{ fontWeight: 600, fontSize: 14 }}>{Number(grade||0).toFixed(1)}</span>
        </div>
      ),
    },
    {
      title: 'Điểm chữ',
      dataIndex: 'letter_grade',
      key: 'letter_grade',
      align: 'center',
      render: (grade: string) => (
        <Tag
          color={letterGradeColor[grade] || 'default'}
          style={{ fontWeight: 700, fontSize: 13, padding: '2px 10px' }}
        >
          {grade}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Sửa">
            <Button
              icon={<EditOutlined />}
              size="small"
              onClick={() => onEdit(record)}
            />
          </Tooltip>
          <Tooltip title="Xoá">
            <Popconfirm
              title="Bạn có muốn xoá môn này?"
              onConfirm={() => handleDelete(record.id)}
              okText="Có"
              cancelText="Không"
              okButtonProps={{ danger: true }}
            >
              <Button danger icon={<DeleteOutlined />} size="small" />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Table<Subject>
      columns={columns}
      dataSource={subjects}
      rowKey="id"
      pagination={false}
      size="middle"
      style={{ marginTop: 8 }}
    />
  );
}
