"use client";

import { useEffect, useState } from "react";
import { adminPerformanceApi, formatPeriod, Performance } from "@/lib/api/performance";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const BASE_PATH = "/admin/performance";
const CATEGORY_LABEL: Record<string, string> = { SI: "SI", SM: "SM", SOLUTION: "솔루션" };

export default function Detail({ perfId }: { perfId: number }) {
  const [item, setItem] = useState<Performance | null>(null);

  useEffect(() => {
    adminPerformanceApi.detail(perfId).then(setItem);
  }, [perfId])

  if (!item) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;
  
  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        title="사업실적 상세"
        action={
          <Button href={`${BASE_PATH}/${perfId}/edit`} size="xm">
            수정
          </Button>
        }
      />
      <Card className="p-6 space-y-3 text-sm">
        <span className="inline-block text-[11px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">
          {CATEGORY_LABEL[item.category]} · {formatPeriod(item.startDate, item.endDate, true)}
        </span>
        <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
        <p className="text-xs text-slate-500">{item.clientName}</p>
        <p className="whitespace-pre-wrap text-slate-700 leading-relaxed pt-2 border-t border-slate-100">{item.content}</p>
      </Card>
      <Button href={BASE_PATH} variant="brand"  className="inline-block text-xs text-slate-500 hover:text-slate-800">
        목록
      </Button>
    </div>
  );
}