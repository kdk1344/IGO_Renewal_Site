"use client";

import { useEffect, useState } from "react";
import { adminBoardApi, BoardDetail } from "@/lib/api/board";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { fileApi } from "@/lib/api/file";

const BASE_PATH = "/admin/notice";
const BOARD_CODE = "NOTICE" as const;

export default function Detail({ boardId }: { boardId: number }) {
  const [detail, setDetail] = useState<BoardDetail | null>(null);

  useEffect(() => {
    adminBoardApi.detail(BOARD_CODE, boardId).then(setDetail);
  }, [boardId])

  if (!detail) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;
  
  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader
        title="공지사항 상세"
        action={
          <Button href={`${BASE_PATH}/${boardId}/edit`} size="xm">
            수정
          </Button>
        }
      />
      <Card className="p-6 space-y-3 text-sm">
        <h3 className="text-lg font-bold text-slate-900">{detail.title}</h3>
        <div className="text-xs text-slate-500 flex gap-3">
          <span>조회수 {detail.viewCount}</span>
          <span>등록일 {detail.regDate?.slice(0, 10)}</span>
        </div>
        <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{detail.content}</p>
        <div className="pb-4">
          {(detail.attachFiles ?? []).length > 0 && (
            <>
              <p className="text-xs font-semibold text-slate-500 mb-2">첨부파일</p>
              <ul className="space-y-1.5">
                {detail.attachFiles.map((f) => (
                  <li key={f.fileId}>
                    <a
                      href={fileApi.downloadUrl(f.fileId)}
                      className="text-sm text-slate-700 hover:text-igo-600 hover:underline flex items-center gap-1.5"
                    >
                      <i className="fa-solid fa-paperclip text-slate-400" />
                      {f.originalName}
                      <span className="text-xs text-slate-400">({(f.fileSize / 1024 / 1024).toFixed(1)}MB)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Card>
      <Button href={BASE_PATH} variant="brand"  className="inline-block text-xs text-slate-500 hover:text-slate-800">
        목록
      </Button>
    </div>
  );
}