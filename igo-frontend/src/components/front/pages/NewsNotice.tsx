import Link from "next/link";
import { BoardListItem, publicBoardApi } from "@/lib/api/board";
import Pagination from "@/components/ui/Pagination";
import { PageHeader } from "@/components/ui/Card";
import DataTable, { Column } from "@/components/ui/DataTable";

type Row = BoardListItem & { id: number; no:number };
type SearchCondition = "ALL" | "TITLE" | "CONTENT";

// 원본: IGO_Front_Desgin.html #page-news-notice / USR-NWS-010
export default async function NewsNotice({ searchParams }: { searchParams?: { page?: string; keyword?: string, condition?: string } }) {
  const page = Number(searchParams?.page ?? 0);
  const keyword = searchParams?.keyword;
  const condition = (searchParams?.condition as SearchCondition) ?? "ALL";
  
  const columns: Column<Row>[] = [
    { header: "번호", width: "w-16", align: "center", 
      render: (r) =>  (
          r.importantYn === "Y" ? (
            <span className="shrink-0 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
              중요
            </span>
          ) : (
            <span className="font-mono">
              {r.no}
            </span> 
          )
      ),
    },
    {
      header: "제목", truncate: true, 
      render: (r) => (
        <Link href={`/news/notice/${r.boardId}`} className="hover:text-igo-600 hover:underline">
          <span className="font-medium text-gray-800">{r.title}</span>
        </Link>
      ),
    },
    { header: "첨부", align: "center", width: "w-16", hideOnMobile: true, render: (r) => (
      r.hasAttachment ? (
          <i className="fa-solid fa-paperclip text-slate-400" />
        ) : "-"
      )
    },
    { header: "조회수", width: "w-20", align: "center", hideOnMobile:true, render: (r) => r.viewCount },
    { header: "등록일시", width: "w-12 sm:w-24", align: "center", render: (r) => r.regDate?.slice(0, 10) },
  ];

  const result = await publicBoardApi.list("NOTICE", { 
    keyword, 
    condition : condition  === "ALL" ? "ALL" : condition, 
    page, 
    size: 10 });

  const rows: Row[] = result.content.map((r, i) => ({
    ...r,
    id: r.boardId,
    no: result.totalElements - result.number * result.size - i,
  }));

  const currentPage = result.number; // 0-base
  const pageHref = (p: number) => `/news/notice?page=${p}&condition=${condition}${keyword ? `&keyword=${keyword}` : ""}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="공지사항"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-4">
        <div className="text-sm text-gray-600">
          전체 <strong className="text-igo-navy">{result.totalElements}</strong>건
        </div>

        {/* GET 폼이라 클라이언트 JS 없이 쿼리스트링만으로 검색됨 */}
        <form action="/news/notice" method="GET" className="flex w-full sm:w-auto gap-2">
          <select
            name="condition"
            defaultValue={condition}
            className="shrink-0 border border-gray-300 rounded-lg text-sm pl-3 pr-8 py-2 bg-white"
          >
            <option value="ALL">검색조건(전체)</option>
            <option value="TITLE">제목</option>
            <option value="CONTENT">내용</option>
          </select>
          <div className="relative flex-1 min-w-0 sm:flex-none sm:w-56">
            <input
              type="text"
              name="keyword"
              defaultValue={keyword}
              placeholder="검색어를 입력하세요"
              className="w-full border border-gray-300 rounded-lg text-sm pl-3 pr-9 py-2"
            />
            <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 leading-none text-gray-400 hover:text-igo-600 flex items-center justify-center">
              <i className="fa-solid fa-magnifying-glass text-sm -translate-y-[1px]" />
            </button>
          </div>
        </form>
      </div>
    <DataTable columns={columns} rows={rows} loading={false} emptyText="등록된 공지사항이 없습니다." />



      <Pagination 
        currentPage={currentPage} // 예: 0
        totalCount={result.totalElements}          // 전체 게시글 105개
        pageSize={result.size}             // 페이지당 10개씩 (총 11페이지 계산됨)
        pageHref={pageHref}
      />
    </div>
  );
}
