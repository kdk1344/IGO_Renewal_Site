"use client";

import { useEffect, useState } from "react";
import { publicRecruitApi, Recruit } from "@/lib/api/recruit";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const BASE_PATH = "/admin/career";
const STATUS_LABEL: Record<string, string> = { OPEN: "모집중", CLOSING_SOON: "마감임박", CLOSED: "마감" };

export default function Detail({ recruitId }: { recruitId: number }) {
  const [item, setItem] = useState<Recruit | null>(null);

  useEffect(() => {
    publicRecruitApi.detail(recruitId).then(setItem);
  }, [recruitId])

  const decodeHtml = (html: string) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };

  if (!item) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;
  
  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        title="채용공고 상세"
        action={
          <Button href={`${BASE_PATH}/${recruitId}/edit`} size="xm">
            수정
          </Button>
        }
      />
      <Card className="p-6 space-y-3 text-sm">
        <span className="inline-block text-[11px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">{STATUS_LABEL[item.status]}</span>
        <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
        <p className="text-xs text-slate-500">
          {item.department} · {item.careerType} · 마감 {item.endDate ?? "상시"}
        </p>
        {/* <div className="border-b border-slate-200 pb-4">
          <p className="whitespace-pre-wrap text-slate-700 leading-relaxed pt-2 border-t border-slate-100">{item.content}</p>
        </div> */}
        <div className="border-b border-slate-200 pb-4">
          <div
            className="rich-content text-slate-700 leading-relaxed pt-2 border-t border-slate-100"
            dangerouslySetInnerHTML={{ __html: decodeHtml(item.content ?? "") }}
          />
        </div>
        <div className="pb-4">
          <span>
            <strong>공고 URL:</strong>{" "}
            <a href={item.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">
              {item.applyUrl}
            </a>
          </span>
        </div>
      </Card>
      <Button href={BASE_PATH} variant="brand"  className="inline-block text-xs text-slate-500 hover:text-slate-800">
        목록
      </Button>
    </div>
  );
}