import List from "@/components/admin/modules/notice/List";
import { Suspense } from "react";

// 사업실적 관리 목록 (메뉴구조도 경로: /admin/notice)
export default function NoticeListPage() {
  return (
    <Suspense fallback={null}>
      <List />
    </Suspense>
  );
}