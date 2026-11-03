"use client";

import { PageHeader } from "@/components/ui/Card";
import { publicHistoryApi, History } from "@/lib/api/history";

import { useEffect, useState } from "react";

const PERIODS = [
  { key: "ALL", label: "전체", from: 0, to: 9999 },
  { key: "2021-2026", label: "2021 ~ 2026", from: 2021, to: 2026 },
  { key: "2016-2020", label: "2016 ~ 2020", from: 2016, to: 2020 },
  { key: "2010-2015", label: "2010 ~ 2015", from: 2010, to: 2015 },
];

const DUMMY_HISTORIES: History[] = [
  { historyId: 1, histYear: "2026", histMonth: "03", content: "글로벌 사업부 신설 및 해외 진출 본격화" },
  { historyId: 2, histYear: "2025", histMonth: "11", content: "아이지오 v2.0 플랫폼 정식 오픈" },
  { historyId: 3, histYear: "2024", histMonth: "08", content: "AI 기반 스마트 검색 서비스 출시" },
  { historyId: 4, histYear: "2023", histMonth: "05", content: "시리즈 A 투자 유치 (50억 원)" },
  { historyId: 5, histYear: "2022", histMonth: "10", content: "기술혁신형 중소기업(Inno-Biz) 인증 획득" },
  { historyId: 6, histYear: "2021", histMonth: "01", content: "아이지오 기업부설연구소 설립" },
  { historyId: 7, histYear: "2019", histMonth: "07", content: "모바일 통합 서비스 가입자 10만 명 돌파" },
  { historyId: 8, histYear: "2017", histMonth: "04", content: "벤처기업 인증 및 특허 출원" },
  { historyId: 9, histYear: "2015", histMonth: "12", content: "(주)아이지오 법인 설립" },
];

export default function CompanyHistory() {

  const [rows, setRows] = useState<History[]>([]);
  const [period, setPeriod] = useState("ALL");

  useEffect(() => {
    publicHistoryApi.list().then(setRows);
  }, []);

  const current = PERIODS.find((p) => p.key === period)!;

  const byYear = new Map<string, History[]>();
  rows
    .filter((r) => Number(r.histYear) >= current.from && Number(r.histYear) <= current.to)
    .forEach((r) => byYear.set(r.histYear, [...(byYear.get(r.histYear) ?? []), r]));


  return (
    <section id="page-company-history" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="연혁"
      />

      {/* 연도별 필터 탭 */}
      <div className="flex border-b border-gray-200 mb-10 overflow-x-auto mt-4">
        {PERIODS.map((p) => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key)}
            className={`text-sm px-6 py-3 border-b-2 whitespace-nowrap ${
              period === p.key
                ? "font-bold border-igo-blue text-igo-blue"
                : "font-medium border-transparent text-gray-500 hover:text-igo-blue"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* 타임라인 목록 */}
      <div className="relative border-l-2 border-igo-blue/30 ml-4 md:ml-32 space-y-10 my-8">
        {[...byYear.entries()].map(([year, items]) => (
          <div key={year} className="history-item relative pl-8">
            <div className="absolute -left-2.5 ..."></div>
            <span className="...">{year}년</span>
            <div className="bg-white p-5 ...">
              {items.map((h) => (
                <p key={h.historyId} className="text-sm font-semibold text-gray-800">
                  {h.histMonth && <span className="text-igo-blue font-bold mr-2">{h.histMonth}월</span>}
                  {h.content}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
