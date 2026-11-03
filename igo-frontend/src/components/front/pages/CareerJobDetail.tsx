import Link from "next/link";
import { redirect } from "next/navigation";
import { publicRecruitApi } from "@/lib/api/recruit";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

const BASE_PATH = "/careers/jobs";
const STATUS_LABEL: Record<string, string> = { OPEN: "모집중", CLOSING_SOON: "마감임박", CLOSED: "마감" };
const STATUS_COLOR: Record<string, string> = {
  OPEN: "bg-emerald-100 text-emerald-700",
  CLOSING_SOON: "bg-red-100 text-amber-700",
  CLOSED: "bg-gray-200 text-gray-500",
};

export default async function CareerJobDetail({ id }: { id: number }) {
  let detail;

  try {
    detail = await publicRecruitApi.detail(id);
  } catch (error) {
    // 2. 백엔드에서 게시글을 찾을 수 없거나 ApiError가 발생하면 Home화면으로 리다이렉트
    redirect("/");
  }

  const decodeHtml = (html: string) => {
    if (!html) return "";
    return html
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");
  };

  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 sm:py-16 lg:px-8 py-12 sm:py-16 space-y-4">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="채용공고 상세"
      />
      <Card className="p-6 text-sm">
        <div className="pb-4 flex items-center gap-2.5">
          <span className={`inline-block shrink-0 text-[11px] font-bold px-2 py-0.5 rounded ${STATUS_COLOR[detail.status]}`}>
            {STATUS_LABEL[detail.status]}
          </span>
          <h3 className="text-lg font-bold text-slate-900 truncate">
            {detail.title}
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl text-xs text-gray-600 mb-6" >
          <div>
            <span> <strong>직군 :</strong> {detail.department} </span>
          </div>
          <div>
            <span> <strong>경력조건 :</strong> {detail.careerType} </span>
          </div>
          <div>
            <span> <strong>마감일 :</strong>  {detail.endDate ?? "상시"} </span>
          </div>
        </div>
        <div className="border-b border-slate-200 pb-4">
          <div
            className="rich-content text-slate-700 leading-relaxed pt-2 border-t border-slate-100"
            dangerouslySetInnerHTML={{ __html: decodeHtml(detail.content ?? "") }}
          />
        </div>
        <div className="pb-4">
          <span>
            <strong>공고 URL:</strong>{" "}
            <a href={detail.applyUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">
              {detail.applyUrl}
            </a>
          </span>
        </div>
      </Card>
      <Button href={BASE_PATH} variant="brand"  className="inline-block text-xs text-slate-500 hover:text-slate-800">
        목록
      </Button>
    </div>
  )
}
