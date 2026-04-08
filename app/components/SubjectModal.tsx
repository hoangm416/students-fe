'use client';

import { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, message, Select } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createStudentSubject, updateStudentSubject } from '@/lib/api';
import { Subject } from '@/lib/types';
import { subjectSchema, createZodValidator } from '@/lib/validations';

interface SubjectModalProps {
  open: boolean;
  onClose: () => void;
  subject?: Subject | null;
  studentId: number;
}

export default function SubjectModal({ open, onClose, subject, studentId }: SubjectModalProps) {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  
  useEffect(() => {
    if (open && subject) {
      form.setFieldsValue(subject);
    } else if (open && !subject) {
      form.resetFields();
    }
  }, [open, subject, form]);

  const mutationParams = {
    onSuccess: () => {
      message.success(subject ? 'Cập nhật môn học thành công!' : 'Thêm môn học thành công!');
      queryClient.invalidateQueries({ queryKey: ['students', studentId, 'subjects'] });
      // Cũng làm mới thông tin tổng quan của danh sách sinh viên nếu cần (để update GPA/số môn)
      queryClient.invalidateQueries({ queryKey: ['students'] });
      onClose();
    },
    onError: (error: any) => {
      message.error(error?.response?.data?.message || 'Có lỗi xảy ra!');
    }
  };

  const createMutation = useMutation({
    mutationFn: (data: Partial<Subject>) => createStudentSubject(studentId, data),
    ...mutationParams
  });

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Subject>) => updateStudentSubject(studentId, subject!.id, data),
    ...mutationParams
  });

  const onFinish = (values: any) => {
    if (subject) {
      updateMutation.mutate(values);
    } else {
      createMutation.mutate(values);
    }
  };

  return (
    <Modal
      title={subject ? 'Sửa điểm môn học' : 'Thêm môn học mới'}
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
      >
        <Form.Item
          name="subject_code"
          label="Mã môn học"
          rules={[createZodValidator(subjectSchema.shape.subject_code)]}
        >
          <Input placeholder="CS101" />
        </Form.Item>
        
        <Form.Item
          name="subject_name"
          label="Tên môn học"
          rules={[createZodValidator(subjectSchema.shape.subject_name)]}
        >
          <Input placeholder="Toán cao cấp" />
        </Form.Item>

        <Form.Item
          name="process_grade"
          label="Điểm quá trình (Hệ 10)"
          rules={[createZodValidator(subjectSchema.shape.process_grade)]}
        >
          <InputNumber style={{ width: '100%' }} min={0} max={10} step={0.1} />
        </Form.Item>

        <Form.Item
          name="final_grade"
          label="Điểm cuối kỳ (Hệ 10)"
          rules={[createZodValidator(subjectSchema.shape.final_grade)]}
        >
          <InputNumber style={{ width: '100%' }} min={0} max={10} step={0.1} />
        </Form.Item>

        <Form.Item
          name="letter_grade"
          label="Điểm chữ"
          rules={[createZodValidator(subjectSchema.shape.letter_grade)]}
        >
          <Select 
            placeholder="Chọn điểm chữ"
            options={[
              { value: 'A', label: 'A' },
              { value: 'B+', label: 'B+' },
              { value: 'B', label: 'B' },
              { value: 'C+', label: 'C+' },
              { value: 'C', label: 'C' },
              { value: 'D+', label: 'D+' },
              { value: 'D', label: 'D' },
              { value: 'F', label: 'F' },
            ]}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
