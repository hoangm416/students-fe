import { z } from 'zod';

export const studentSchema = z.object({
  student_code: z.string({ required_error: 'Vui lòng nhập mã SV' })
    .min(3, 'Mã SV phải có ít nhất 3 ký tự')
    .max(10, 'Mã SV không được vượt quá 10 ký tự'),
  full_name: z.string({ required_error: 'Vui lòng nhập họ tên' })
    .min(1, 'Vui lòng nhập họ tên'),
  id_number: z.string({ required_error: 'Vui lòng nhập CCCD/CMND' })
    .regex(/^[0-9]{12}$/, 'CCCD phải bao gồm đúng 12 chữ số'),
  email: z.string({ required_error: 'Vui lòng nhập email' })
    .regex(/^[^\s]+@[^\s]+$/, 'Email không hợp lệ'),
  birth_date: z.any({ required_error: 'Vui lòng chọn ngày sinh' }), 
  gpa: z.number({ required_error: 'Vui lòng nhập GPA', invalid_type_error: 'GPA phải là số' })
    .min(0, 'GPA không được nhỏ hơn 0')
    .max(4, 'GPA không được lớn hơn 4'),
  is_active: z.boolean().optional(),
});

export const subjectSchema = z.object({
  subject_code: z.string({ required_error: 'Vui lòng nhập mã môn học' })
    .min(4, 'Mã môn học phải có ít nhất 4 ký tự')
    .max(10, 'Mã môn học không vượt quá 10 ký tự'),
  subject_name: z.string({ required_error: 'Vui lòng nhập tên môn học' })
    .min(1, 'Vui lòng nhập tên môn học'),
  process_grade: z.number({ required_error: 'Vui lòng nhập điểm quá trình', invalid_type_error: 'Điểm phải là số' })
    .min(0, 'Điểm không được nhỏ hơn 0')
    .max(10, 'Điểm không được lớn hơn 10'),
  final_grade: z.number({ required_error: 'Vui lòng nhập điểm cuối kỳ', invalid_type_error: 'Điểm phải là số' })
    .min(0, 'Điểm không được nhỏ hơn 0')
    .max(10, 'Điểm không được lớn hơn 10'),
  letter_grade: z.string({ required_error: 'Vui lòng nhập điểm chữ' })
    .min(1, 'Vui lòng nhập điểm chữ'),
});

export const createZodValidator = (schema: z.ZodTypeAny) => {
  return () => ({
    validator: async (_: any, value: any) => {
      const result = await schema.safeParseAsync(value);
      if (!result.success) {
        throw new Error(result.error.issues[0].message);
      }
    }
  });
};
