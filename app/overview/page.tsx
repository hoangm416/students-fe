import OverviewPageClient from "./OverviewPageClient";

export const metadata = {
  title: 'Tổng quan hệ thống',
  description: 'Thống kê số lượng sinh viên theo xếp loại và trạng thái',
};

export default function OverviewPage() {
  return <OverviewPageClient />;
}
