'use client';

import React, { useEffect, useState } from "react";
import { publicHomeApi, Summary } from "@/lib/api/home";
import { ApiError } from "next/dist/server/api-utils";


// 게시판 코드별 뱃지 정보 매핑
const getBoardCategoryBadge = (boardCode: string) => {
  switch (boardCode) {
    case "NEWS":
    case "PRESS":
      return { label: "[보도]", colorClass: "text-blue-600" };
    case "NOTICE":
      return { label: "[공지]", colorClass: "text-red-500" };
    case "DATA":
      return { label: "[자료]", colorClass: "text-emerald-600" };
    default:
      return { label: "", colorClass: "" };
  }
};

// 고유 정적 데이터
const BUSINESS_SERVICES = [
  {
    id: 'si',
    title: 'SI 사업',
    description: '고객 맞춤형 시스템 통합 구축 및 차세대 금융/기업 플랫폼 개발. 인터넷뱅킹, 리스크관리 등 성공적인 사업 이력.',
    iconClass: 'fa-solid fa-network-wired',
    bgClass: 'bg-blue-50',
    textClass: 'text-igo-blue',
    url: '/business/si',
  },
  {
    id: 'sm',
    title: 'SM 사업',
    description: '안정적인 시스템 유지보수 및 24/7 전문 운영 관리 서비스. 고품질 관리를 통한 IT 운영비용 절감.',
    iconClass: 'fa-solid fa-headset',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-600',
    url: '/business/sm',
  },
  {
    id: 'partners',
    title: '고객사/협력사',
    description: '주요 대기업 및 금융/공공기관과의 견고한 신뢰 기반 협력 파트너십. 탄탄한 상생 네트워크 구축.',
    iconClass: 'fa-solid fa-handshake',
    bgClass: 'bg-indigo-50',
    textClass: 'text-indigo-600',
    url: '/business/partners',
  },
];

// ==========================================
// Main Component
// ==========================================
export default function Home() {
  const [form, setForm] = useState<Summary | null> (null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);

    publicHomeApi
      .summary()
      .then((res) => setForm(res))
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : "데이터를 불러오는 중 오류가 발생했습니다.");
      })
  }, []);

  return (
    <section id="page-home">
      {/* 에러 메시지 바 */}
      {error && (
        <div className="max-w-7xl mx-auto mt-4 px-4 sm:px-6 lg:px-8">
          <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">
            {error}
          </div>
        </div>
      )}

      {/* 홈 화면 정보 */}
      <div className="bg-igo-navy via-slate-800 to-igo-blue text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-500/20 text-blue-300 text-xs sm:text-sm font-semibold px-3 py-1 rounded-full mb-4 border border-blue-400/30">
              NO.1 FINANCIAL IT & FRAMEWORK PROVIDER
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-4">
              스마트한 IT 솔루션으로<br className="sm:inline" /> 비즈니스 미래를 혁신합니다
            </h1>
            <p className="text-base sm:text-xl text-gray-300 mb-8 font-light">
              SI/SM 전문 기술력과 독자적인 IGO/ICC 프레임워크 기반 최고의 파트너
            </p>
          </div>

          {/* 통계 카운터 영역 */}
          <div className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="/performance?category=SI"
              className="bg-white/10 hover:bg-white/20 border border-white/15 p-5 rounded-xl text-center backdrop-blur-md transition group"
            >
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-400 group-hover:scale-105 transition-transform">
                {form?.performanceStats?.siCount ?? 0}<span className="text-lg font-normal text-white">건</span>
              </p>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 font-medium">SI 구축 실적</p>
            </a>

            <a
              href="/performance?category=SM"
              className="bg-white/10 hover:bg-white/20 border border-white/15 p-5 rounded-xl text-center backdrop-blur-md transition group"
            >
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 group-hover:scale-105 transition-transform">
                {form?.performanceStats?.smCount ?? 0}<span className="text-lg font-normal text-white">건</span>
              </p>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 font-medium">SM 운영 관리</p>
            </a>

            <a
              href="/performance?category=SOLUTION"
              className="bg-white/10 hover:bg-white/20 border border-white/15 p-5 rounded-xl text-center backdrop-blur-md transition group"
            >
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-400 group-hover:scale-105 transition-transform">
                {form?.performanceStats?.solutionCount ?? 0}<span className="text-lg font-normal text-white">건</span>
              </p>
              <p className="text-xs sm:text-sm text-gray-300 mt-1 font-medium">솔루션 실적</p>
            </a>
          </div>
        </div>
      </div>

      {/* 주요 사업 영역 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">주요 사업 영역</h2>
          <p className="text-gray-500 text-sm mt-2">금융, 공공, 일반 기업 시스템 개발 및 체계적 IT 위탁 운영</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BUSINESS_SERVICES.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className={`w-12 h-12 ${service.bgClass} ${service.textClass} rounded-lg flex items-center justify-center text-xl mb-4 font-bold`}>
                  <i className={service.iconClass}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
              </div>
              <a href={service.url} className={`inline-flex items-center ${service.textClass} font-semibold text-sm hover:gap-2 transition-all`}>
                자세히 보기 <i className="fa-solid fa-arrow-right text-xs ml-1.5"></i>
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8 border-y border-gray-200">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-4 bg-blue-50 text-igo-blue rounded-xl text-3xl sm:block">
              <i className="fa-solid fa-cubes-stacked"></i>
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Solution Architecture</span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-1">아이지오 솔루션 - ICC 프레임워크</h3>
              <p className="text-gray-600 text-sm mt-2">
                고성능 웹/앱 개발을 위한 엔터프라이즈 통합 개발 프레임워크. 특허받은 무중단 Hot Deploy 기술 적용.
              </p>
            </div>
          </div>
          <a href="/solution/icc" className="whitespace-nowrap bg-igo-navy hover:bg-slate-800 text-white font-semibold text-sm px-6 py-3 rounded-lg shadow transition">
            자세히 보기 →
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* 뉴스룸 카드 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <h4 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <i className="fa-regular fa-newspaper text-igo-blue"></i> 뉴스룸 최신글
              </h4>
              <a href="/news/notice" className="text-xs text-gray-400 hover:text-igo-blue">더보기</a>
            </div>
            <ul className="space-y-3 text-sm">
              {form?.latestNews && form.latestNews.length > 0 ? (
                form.latestNews.map((news) => {
                  const badge = getBoardCategoryBadge(news.boardCode);
                  return (
                    <li key={news.boardId} className="truncate">
                      <a href={`/news/${news.boardCode.toLowerCase()}/${news.boardId}`} className="text-gray-700 hover:text-igo-blue font-medium">
                        {badge.label && (
                          <span className={`${badge.colorClass} text-xs font-bold mr-1`}>
                            {badge.label}
                          </span>
                        )}
                        {news.title}
                      </a>
                    </li>
                  );
                })
              ) : (
                <li className="text-gray-400 text-xs">등록된 게시글이 없습니다.</li>
              )}
            </ul>
          </div>
        </div>

        {/* 위치 및 안내 카드 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <h4 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <i className="fa-solid fa-location-dot text-red-500"></i> 오시는길 요약
              </h4>
              <a href="/company/location" className="text-xs text-gray-400 hover:text-igo-blue">약도보기</a>
            </div>
            <p className="text-sm font-semibold text-gray-800">서울 영등포구 선유로49길 23</p>
            <p className="text-xs text-gray-500 mt-1">아이에스비즈타워2차 712호 (지하철 9호선 선유도역)</p>
            <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-600 space-y-1">
              <p>TEL: 02-715-1222 / 070-4618-3049</p>
            </div>
          </div>
        </div>

        {/* 채용 공고 카드 */}
        <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
          <div>
            <div className="inline-block bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded mb-2">
              RECRUITING
            </div>
            <h4 className="font-bold text-lg mb-1">함께 성장할 인재를 모십니다</h4>
            <p className="text-xs text-blue-200">아이지오의 미래를 함께 만들어갈 역량있는 인재를 찾습니다.</p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full border border-white/30">
              인재 채용 중 <strong className="text-emerald-300">{form?.recruitOpenCount ?? 0}건</strong>
            </span>
            <a href="/careers/jobs" className="bg-white text-indigo-900 font-bold text-xs px-3.5 py-2 rounded shadow hover:bg-gray-100 transition">
              공고 조회 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}