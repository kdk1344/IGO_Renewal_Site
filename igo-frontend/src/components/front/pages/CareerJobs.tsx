import Link from "next/link";
import { Recruit, publicRecruitApi } from "@/lib/api/recruit";
import Pagination from "@/components/ui/Pagination";
import { PageHeader } from "@/components/ui/Card";
import DataTable, { Column } from "@/components/ui/DataTable";

type Row = Recruit & { id: number };
const STATUS_LABEL: Record<string, string> = { OPEN: "모집중", CLOSING_SOON: "마감임박", CLOSED: "마감" };
const STATUS_COLOR: Record<string, string> = {
  OPEN: "bg-emerald-100 text-emerald-700",
  CLOSING_SOON: "bg-red-100 text-amber-700",
  CLOSED: "bg-gray-200 text-gray-500",
};


export default async function CareerJobs({ searchParams }: { searchParams?: { page?: string; keyword?: string, condition?: string } }) {

  const page = Number(searchParams?.page ?? 0);
  const keyword = searchParams?.keyword;
  const condition = searchParams?.condition?? "ALL";
  
  const columns: Column<Row>[] = [
    { header: "구분", width: "w-24", align: "center", 
      render: (r) => 
            <span className={`inline-block shrink-0 text-[11px] font-bold px-2 py-0.5 rounded ${STATUS_COLOR[r.status]}`}>
              {STATUS_LABEL[r.status]}
            </span>
            },
    { header: "직군", width: "w-20", align: "center", hideOnMobile:true, render: (r) => <span className="font-mono">{r.department}</span> },
    {
      header: "공고명", align: "center", truncate: true,
      render: (r) => (
        <Link href={`/careers/jobs/${r.recruitId}`} className="hover:text-igo-600 hover:underline">
          <span className="font-medium text-gray-800">{r.title}</span>
        </Link>
      ),
    },
    { header: "경력조건", width: "w-20", align: "center", render: (r) => r.careerType, hideOnMobile: true },
    { header: "마감일", width: "w-12 sm:w-24", align: "center", render: (r) => r.endDate?.slice(0, 10) },
  ];
  
  const result = await publicRecruitApi.list({ 
    keyword: keyword, 
    condition: condition,
    page: page, 
    size: 10});
  const rows : Row[] = result.content.map((r) => ({...r, id:r.recruitId}));

  const currentPage = result.number; // 0-base
  const pageHref = (p: number) => `/careers/jobs?page=${p}&condition=${condition}${keyword ? `&keyword=${keyword}` : ""}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 sm:py-16 lg:px-8 py-12 sm:py-16">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="채용공고"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-4">
        <div className="text-sm text-gray-600">
          전체 <strong className="text-igo-navy">{result.totalElements}</strong>건
        </div>

        {/* GET 폼이라 클라이언트 JS 없이 쿼리스트링만으로 검색됨 */}
        <form action="/careers/jobs" method="GET" className="flex w-full sm:w-auto gap-2">
          <select
            name="condition"
            defaultValue={condition}
            className="shrink-0 border border-gray-300 rounded-lg text-sm pl-3 pr-8 py-2 bg-white"
          >
            <option value="ALL">구분(전체)</option>
            <option value="OPEN">진행중</option>
            <option value="CLOSING_SOON">마감임박</option>
            <option value="CLOSED">마감</option>
          </select>
          <div className="relative flex-1 min-w-0 sm:flex-none sm:w-56">
            <input
              type="text"
              name="keyword"
              defaultValue={keyword}
              placeholder="공고명 및 직군으로 검색"
              className="w-full border border-gray-300 rounded-lg text-sm pl-3 pr-9 py-2"
            />
            <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 leading-none text-gray-400 hover:text-igo-600 flex items-center justify-center">
              <i className="fa-solid fa-magnifying-glass text-sm -translate-y-[1px]" />
            </button>
          </div>
        </form>
      </div>

    <DataTable columns={columns} rows={rows} loading={false} emptyText="등록된 채용공고가 없습니다." />



      <Pagination 
        currentPage={currentPage} // 예: 0
        totalCount={result.totalElements}          // 전체 게시글 105개
        pageSize={result.size}             // 페이지당 10개씩 (총 11페이지 계산됨)
        pageHref={pageHref}
      />
    </div>
  );
}
