import axios from 'axios';
import { Student, Subject } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStudents = async (): Promise<Student[]> => {
  const { data } = await api.get('/students');
  console.log("Students data",data);
  return data.data;
};

export const getStudent = async (id: number): Promise<Student> => {
  const { data } = await api.get(`/students/${id}`);
  return data.data;
};

export const createStudent = async (student: Partial<Student>): Promise<Student> => {
  const { data } = await api.post('/students', { student });
  return data.data;
};

export const updateStudent = async (id: number, student: Partial<Student>): Promise<Student> => {
  const { data } = await api.put(`/students/${id}`, { student });
  return data.data;
};

export const deleteStudent = async (id: number): Promise<void> => {
  await api.delete(`/students/${id}`);
};

// Subjects
export const getStudentSubjects = async (studentId: number): Promise<Subject[]> => {
  const { data } = await api.get(`/students/${studentId}/subjects`);
  return data.data;
};

export const createStudentSubject = async (studentId: number, subject: Partial<Subject>): Promise<Subject> => {
  const { data } = await api.post(`/students/${studentId}/subjects`, { subject });
  return data.data;
};

export const updateStudentSubject = async (studentId: number, subjectId: number, subject: Partial<Subject>): Promise<Subject> => {
  const { data } = await api.put(`/students/${studentId}/subjects/${subjectId}`, { subject });
  return data.data;
};

export const deleteStudentSubject = async (studentId: number, subjectId: number): Promise<void> => {
  await api.delete(`/students/${studentId}/subjects/${subjectId}`);
};
