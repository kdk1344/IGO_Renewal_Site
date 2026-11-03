"use client";

import { useEffect, useState } from "react";
import { adminFaqApi, Faq } from "@/lib/api/faq";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const BASE_PATH = "/admin/faq";

export default function Detail({ faqId }: { faqId: number }) {
  const [item, setItem] = useState<Faq | null>(null);

  useEffect(() => {
    adminFaqApi.detail(faqId).then(setItem);
  }, [faqId])

  if (!item) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;
  
  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        title="FAQ 상세"
        action={
          <Button href={`${BASE_PATH}/${faqId}/edit`} size="xm">
            수정
          </Button>
        }
      />
      <Card className="p-6 space-y-3 text-sm">
        <span className="inline-block text-[11px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">{item.category}</span>
        <h3 className="text-lg font-bold text-slate-900">Q. {item.question}</h3>
        <p className="whitespace-pre-wrap text-slate-700 leading-relaxed pt-2 border-t border-slate-100">A. {item.answer}</p>
      </Card>
      <Button href={BASE_PATH} variant="brand"  className="inline-block text-xs text-slate-500 hover:text-slate-800">
        목록
      </Button>
    </div>
  );
}