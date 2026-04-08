import StudentDetailsClient from "./StudentDetailsClient";

export const metadata = {
  title: 'Chi tiết sinh viên',
  description: 'Thông tin hồ sơ và điểm số môn học của sinh viên',
};

// Wait for the params object which is a promise in Next.js 15+
export default async function StudentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const studentId = parseInt(resolvedParams.id, 10);

  return <StudentDetailsClient studentId={studentId} />;
}
