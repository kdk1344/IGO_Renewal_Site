import Link from "next/link";
import { redirect } from "next/navigation";
import { publicBoardApi } from "@/lib/api/board";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { fileApi } from "@/lib/api/file";

const BASE_PATH = "/news/notice";

export default async function NewsNoticeDetail({ id }: { id: number }) {
  let detail;

  try {
    detail = await publicBoardApi.detail("NOTICE", id);
  } catch (error) {
    // 2. 백엔드에서 게시글을 찾을 수 없거나 ApiError가 발생하면 404 페이지로 전환
    redirect("/");
  }

  if (!detail) {
    redirect("/");
  }

  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-4">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="공지사항 상세"
      />
      <Card className="p-6 text-sm">
        <div className="">
          <h3 className="text-xl font-bold text-slate-900">{detail.title}</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl text-xs text-gray-600 mb-6" >
          <div>
            <span> <strong>작성자 :</strong> {detail.regId} </span>
          </div>
          <div>
            <span> <strong>등록일 :</strong> {detail.regDate?.slice(0, 10)} </span>
          </div>
          <div>
            <span> <strong>조회수 :</strong>  {detail.viewCount} </span>
          </div>
        </div>
        <div className="border-b border-slate-200 pb-4">
          <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{detail.content}</p>
        </div>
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
  )
}
