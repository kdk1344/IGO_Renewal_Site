"use client";

import { useEffect, useRef, useState } from "react";
import { formatPeriod, type Performance, type PerformanceCategory } from "@/lib/api/performance";

const CATEGORY_LABEL: Record<PerformanceCategory, string> = { SI: "SI", SM: "SM", SOLUTION: "솔루션" };

// 에디터(HTML)로 저장된 내용과 기존 일반 텍스트를 모두 처리
const looksLikeHtml = (s: string) => /<\/?[a-z][\s\S]*>/i.test(s);

export default function PerformanceCards({ items }: { items: Performance[] }) {
  const [selected, setSelected] = useState<Performance | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // 팝업이 열려 있는 동안: ESC로 닫기, 배경 스크롤 잠금, 닫기 버튼에 포커스
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <button
            key={item.perfId}
            type="button"
            onClick={() => setSelected(item)}
            className="text-left w-full bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-igo-600 transition cursor-pointer"
          >
            <div>
              {/* 상단: 카테고리 뱃지 & 기간 */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-igo-50 text-igo-600 border border-igo-100">
                  {CATEGORY_LABEL[item.category]}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {formatPeriod(item.startDate, item.endDate)}
                </span>
              </div>
              {/* 중단: 제목 */}
              <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
            </div>
            {/* 하단: 발주처 (구분선 추가로 완성도 UP) */}
            <div className="pt-3 border-t border-gray-100 flex items-center gap-2 text-xs">
              <span className="text-gray-400 font-medium shrink-0">발주처</span>
              <span className="text-gray-200">|</span>
              <span className="text-gray-700 font-medium truncate">
                {item.clientName}
              </span>
            </div>
            {/* <p className="text-xs text-gray-500">{item.clientName}</p> */}
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="perf-modal-title"
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-gray-200">
              <div>
                <span className="inline-block text-[11px] font-bold text-igo-600 bg-igo-50 px-2 py-0.5 rounded mb-2">
                  {CATEGORY_LABEL[selected.category]}
                </span>
                <h2 id="perf-modal-title" className="text-xl font-bold text-gray-900">
                  {selected.title}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="닫기"
                className="text-gray-400 hover:text-gray-600 shrink-0"
              >
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <dl className="grid grid-cols-[5rem_1fr] gap-y-2 text-sm bg-gray-50 rounded-lg p-4">
                <dt className="font-bold text-gray-700">고객사</dt>
                <dd className="text-gray-700">{selected.clientName}</dd>
                <dt className="font-bold text-gray-700">수행 기간</dt>
                <dd className="text-gray-700">{formatPeriod(selected.startDate, selected.endDate, true)}</dd>
              </dl>

              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">사업 개요 및 주요 내용</h3>
                {!selected.content ? (
                  <p className="text-sm text-gray-400">등록된 내용이 없습니다.</p>
                ) : looksLikeHtml(selected.content) ? (
                  <div
                    className="rich-content text-sm text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: selected.content }}
                  />
                ) : (
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{selected.content}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end p-6 pt-0">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-5 py-2 rounded-lg bg-igo-navy text-white text-sm font-semibold"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
