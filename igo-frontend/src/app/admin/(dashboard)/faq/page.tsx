import List from "@/components/admin/modules/faq/List";
import { Suspense } from "react";

// FAQ 관리 목록 (메뉴구조도 경로: /admin/faq)
export default function FaqListPage() {
  return (
    <Suspense fallback={null}>
      <List />
    </Suspense>
  );
}