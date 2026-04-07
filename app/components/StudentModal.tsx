'use client';

import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Switch, DatePicker, message } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { createStudent, updateStudent } from '@/lib/api';
import { Student } from '@/lib/types';
import { studentSchema, createZodValidator } from '@/lib/validations';

interface StudentModalProps {
  open: boolean;
  onClose: () => void;
  student?: Student | null;
}

export default function StudentModal({ open, onClose, student }: StudentModalProps) {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  
  useEffect(() => {
    if (open && student) {
      form.setFieldsValue({
        ...student,
        birth_date: student.birth_date ? dayjs(student.birth_date) : null,
      });
    } else if (open && !student) {
      form.resetFields();
    }
  }, [open, student, form]);

  const mutationParams = {
    onSuccess: () => {
      message.success(student ? 'Cập nhật sinh viên thành công!' : 'Thêm sinh viên thành công!');
      queryClient.invalidateQueries({ queryKey: ['students'] });
      onClose();
    },
    onError: (error: any) => {
      message.error(error?.response?.data?.message || 'Có lỗi xảy ra!');
    }
  };

  const createMutation = useMutation({
    mutationFn: (data: Partial<Student>) => createStudent(data),
    ...mutationParams
  });

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Student>) => updateStudent(student!.id, data),
    ...mutationParams
  });

  const onFinish = (values: any) => {
    const payload = {
      ...values,
      birth_date: values.birth_date ? values.birth_date.format('YYYY-MM-DD') : null,
      gpa: values.gpa || 0,
    };
    
    if (student) {
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <Modal
      title={student ? 'Sửa thông tin sinh viên' : 'Thêm sinh viên mới'}
      open={open}
      onCancel={onClose}
      onOk={() => form.submit()}
      confirmLoading={createMutation.isPending || updateMutation.isPending}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ is_active: true, gpa: 0 }}
      >
        <Form.Item
          name="student_code"
          label="Mã SV"
          rules={[createZodValidator(studentSchema.shape.student_code)]}
        >
          <Input placeholder="SV001" />
        </Form.Item>
        
        <Form.Item
          name="full_name"
          label="Họ tên"
          rules={[createZodValidator(studentSchema.shape.full_name)]}
        >
          <Input placeholder="Nguyễn Văn A" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[createZodValidator(studentSchema.shape.email)]}
        >
          <Input placeholder="email@student.edu.vn" />
        </Form.Item>

        <Form.Item
          name="id_number"
          label="CCCD / CMND"
          rules={[createZodValidator(studentSchema.shape.id_number)]}
        >
          <Input placeholder="012345678912" />
        </Form.Item>

        <Form.Item
          name="birth_date"
          label="Ngày sinh"
          rules={[createZodValidator(studentSchema.shape.birth_date)]}
        >
          <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" placeholder="Chọn ngày sinh" />
        </Form.Item>

        <Form.Item
          name="gpa"
          label="GPA"
          rules={[createZodValidator(studentSchema.shape.gpa)]}
        >
          <InputNumber style={{ width: '100%' }} min={0} max={4} step={0.1} />
        </Form.Item>

        <Form.Item
          name="is_active"
          label="Trạng thái hoạt động"
          valuePropName="checked"
        >
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  );
}
