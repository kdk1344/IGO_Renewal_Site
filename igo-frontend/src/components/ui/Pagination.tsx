import Link from 'next/link';

interface PaginationProps {
  currentPage: number; // 0-indexed (0이 첫 번째 페이지)
  totalCount: number;  // 전체 아이템/게시글 수
  pageSize: number;    // 한 페이지당 보여줄 게시글 수
  pageHref: (page: number) => string;
}

export default function Pagination({
  currentPage,
  totalCount,
  pageSize,
  pageHref,
}: PaginationProps) {
  // 전체 게시글 수와 페이지당 수로 총 페이지 수 계산
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      {/* 이전 페이지 버튼 */}
      <Link
        href={pageHref(Math.max(0, currentPage - 1))}
        className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-400 hover:bg-gray-50"
      >
        <i className="fa-solid fa-chevron-left text-xs" />
      </Link>

      {/* 페이지 번호 목록 */}
      {Array.from({ length: totalPages }).map((_, i) => (
        <Link
          key={i}
          href={pageHref(i)}
          className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium ${
            i === currentPage
              ? "bg-igo-navy text-white"
              : "border border-gray-300 text-gray-600 hover:bg-gray-50"
          }`}
        >
          {i + 1}
        </Link>
      ))}

      {/* 다음 페이지 버튼 */}
      <Link
        href={pageHref(Math.min(totalPages - 1, currentPage + 1))}
        className="w-8 h-8 flex items-center justify-center rounded border border-gray-300 text-gray-400 hover:bg-gray-50"
      >
        <i className="fa-solid fa-chevron-right text-xs" />
      </Link>
    </div>
  );
}