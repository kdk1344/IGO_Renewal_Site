import List from "@/components/admin/modules/performance/List";
import { Suspense } from "react";

// 사업실적 관리 목록 (메뉴구조도 경로: /admin/performance)
export default function PerformanceListPage() {
  return (
    <Suspense fallback={null}>
      <List />
    </Suspense>
  );
}