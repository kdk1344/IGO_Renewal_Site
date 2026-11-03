"use client";

import { useEffect, useState } from "react";
import { adminBoardApi, BoardDetail } from "@/lib/api/board";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { fileApi } from "@/lib/api/file";

const BASE_PATH = "/admin/press";
const BOARD_CODE = "PRESS" as const;

export default function Detail({ boardId }: { boardId: number }) {
  const [detail, setDetail] = useState<BoardDetail | null>(null);

  useEffect(() => {
    adminBoardApi.detail(BOARD_CODE, boardId).then(setDetail);
  }, [boardId])

  if (!detail) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;
  
  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        title="보도자료 상세"
        action={
          <Button href={`${BASE_PATH}/${boardId}/edit`} size="xm">
            수정
          </Button>
        }
      />
      <Card className="p-6 text-sm">
        <div className="">
          <h3 className="text-xl font-bold text-slate-900">{detail.title}</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl text-xs text-gray-600 mb-6" >
          <div>
            <span> <strong>언론사 :</strong> {detail.publisher} </span>
          </div>
          <div>
            <span> <strong>등록일시 :</strong> {detail.pressDate?.slice(0, 10)} </span>
          </div>
        </div>
        <div className="border-b border-slate-200 pb-4">
          <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{detail.content}</p>
        </div>
        <div className="pb-4">
          <span>
            <strong>원문 URL:</strong>{" "}
            <a href={detail.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">
              {detail.sourceUrl}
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