export interface Subject {
  id: number;
  subject_code: string;
  subject_name: string;
  process_grade: number;
  final_grade: number;
  letter_grade: string;
  student_id: number;
}

export interface Student {
  id: number;
  student_code: string;
  full_name: string;
  id_number: string;
  email: string;
  birth_date: string;
  gpa: number;
  is_active: boolean;
  subjects?: Subject[];
}
