import PerformanceCards from "@/components/admin/modules/performance/PerFormanceCards";
import { PageHeader } from "@/components/ui/Card";
import Pagination from "@/components/ui/Pagination";
import { publicPerformanceApi, PerformanceCategory } from "@/lib/api/performance";

const CATEGORY_LABEL: Record<PerformanceCategory, string> = { SI: "SI", SM: "SM", SOLUTION: "솔루션" };

export default async function Performance({
  searchParams,
}: {
  searchParams?: { category?: PerformanceCategory; period?: string; keyword?: string; page?: string };
}) {
  const category = searchParams?.category;
  const period = searchParams?.period;
  const keyword = searchParams?.keyword;
  const page = Math.max(0, Number(searchParams?.page ?? 0) || 0);

  const result = await publicPerformanceApi.list({ 
    category, 
    period : period === "ALL" ? undefined : period, 
    keyword,
    page,
    size: 10 
  });

  const currentPage = result.number;

  const pageHref = (p: number) => {
    const qs = new URLSearchParams();
    if (category) qs.set("category", category);
    if (period) qs.set("period", period);
    if (keyword) qs.set("keyword", keyword);
    qs.set("page", String(p));
    return `/performance?${qs.toString()}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="주요실적"
      />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-4">

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(["", "SI", "SM", "SOLUTION"] as const).map((c) => (
            <a
              key={c || "ALL"}
              href={c ? `/performance?category=${c}` : "/performance"}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                category === c || (!category && c === "")
                  ? "bg-igo-navy text-white border-igo-navy"
                  : "bg-white text-gray-600 border-gray-300 hover:border-igo-navy"
              }`}
            >
              {c === "" ? "전체" : CATEGORY_LABEL[c]}
            </a>
          ))}
        </div>
        
        {/* 검색 조건: 연도 드롭다운 + 키워드 검색 */}
        <form action="/performance" method="GET" className="flex flex-wrap justify-center gap-2 mb-10">
          {category && <input type="hidden" name="category" value={category} />}
          <select name="period" defaultValue={period ?? ""} className="border border-gray-300 rounded-lg text-sm px-3 py-2 bg-white">
            <option value="">전체 연도</option>
            <option value="2021-2026">2021년-2026년</option>
            <option value="2016-2020">2016년-2020년</option>
            <option value="2010-2015">2010년-2015년</option>
          </select>
          <input
            type="text"
            name="keyword"
            defaultValue={keyword}
            placeholder="프로젝트명 또는 고객사 입력"
            className="border border-gray-300 rounded-lg text-sm px-3 py-2 w-64"
          />
          <button type="submit" className="bg-igo-navy text-white text-sm font-semibold px-5 py-2 rounded-lg">
            검색
          </button>
        </form>
      </div>

      {result.content.length === 0 ? (
        <p className="text-center text-gray-400 py-16">등록된 실적이 없습니다.</p>
      ) : (
        <PerformanceCards items={result.content} />
      )}

      <Pagination 
        currentPage={currentPage} 
        totalCount={result.totalElements}       
        pageSize={result.size}        
        pageHref={pageHref}
      />
    </div>
  );
}
