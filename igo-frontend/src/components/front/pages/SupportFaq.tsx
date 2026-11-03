import Link from "next/link";
import { PageHeader } from "@/components/ui/Card";
import { publicFaqApi } from "@/lib/api/faq";

const CATEGORY_LABEL: Record<string, string> = {
  SOLUTION: "기술/솔루션",
  MAINTENANCE: "유지보수",
  BUSINESS: "사업/제안",
  PARTNERSHIP: "협력",
};

const TABS = [{ code: "", label: "전체" }, ...Object.entries(CATEGORY_LABEL).map(([code, label]) => ({ code, label }))];

// 탭을 옮겨도 검색어가 유지되도록 쿼리스트링을 만든다
const buildHref = (category: string, keyword: string) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (keyword) params.set("keyword", keyword);
  const qs = params.toString();
  return qs ? `/support/faq?${qs}` : "/support/faq";
};

export default async function SupportFaq({
  searchParams,
}: {
  searchParams?: { category?: string; keyword?: string };
}) {
  // 알 수 없는 category 값은 "전체"로 취급
  const category = searchParams?.category && CATEGORY_LABEL[searchParams.category] ? searchParams.category : "";
  const keyword = searchParams?.keyword?.trim() ?? "";

  const result = await publicFaqApi.list({
    category: category || undefined,
    keyword: keyword || undefined,
    size: 100,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <PageHeader title="자주묻는질문" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-4">
        {/* 1. 카테고리 탭 - 결과가 없어도 항상 표시 */}
        <nav aria-label="FAQ 카테고리" className="flex flex-wrap border border-gray-200 bg-gray-50">
          {TABS.map((t) => {
            const active = t.code === category;
            return (
              <Link
                key={t.code || "ALL"}
                href={buildHref(t.code, keyword)}
                aria-current={active ? "page" : undefined}
                className={`px-5 py-3 text-sm transition ${
                  active ? "bg-white font-bold text-igo-navy" : "text-gray-600 hover:text-igo-navy"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* 2. 검색창 - 결과가 없어도 항상 표시 */}
      <form action="/support/faq" method="GET" className="mt-4 relative">
        {category && <input type="hidden" name="category" value={category} />}
        <input
          key={keyword}
          type="text"
          name="keyword"
          defaultValue={keyword}
          placeholder="궁금한 내용을 검색하세요"
          className="w-full border border-gray-400 px-4 py-3 pr-12 text-sm focus:outline-none focus:border-igo-navy"
        />
        <button type="submit" aria-label="검색" className="absolute inset-y-0 right-0 px-4 text-gray-700">
          <i className="fa-solid fa-magnifying-glass" />
        </button>
      </form>

      {/* 3. FAQ 목록 */}
      <div className="mt-6 space-y-3">
        {result.content.length === 0 ? (
          <p className="text-center text-gray-400 py-16">
            {keyword || category ? "검색 결과가 없습니다." : "등록된 FAQ가 없습니다."}
          </p>
        ) : (
          result.content.map((item) => (
            <details key={item.faqId} className="group border border-gray-200 bg-white shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 group-open:bg-igo-50 [&::-webkit-details-marker]:hidden">
                <span className="font-bold text-gray-900 group-open:text-igo-600">
                  {item.category && (
                    <span className="mr-1 font-medium text-igo-600">[{CATEGORY_LABEL[item.category] ?? item.category}]</span>
                  )}
                  Q. {item.question}
                </span>
                <i className="fa-solid fa-chevron-down shrink-0 text-xs text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="flex gap-2 border-t border-igo-100 bg-igo-50 px-5 py-4 text-sm text-gray-600">
                <span className="font-bold text-igo-600">A</span>
                <p className="whitespace-pre-wrap leading-relaxed">{item.answer}</p>
              </div>
            </details>
          ))
        )}
      </div>
    </div>
  );
}
