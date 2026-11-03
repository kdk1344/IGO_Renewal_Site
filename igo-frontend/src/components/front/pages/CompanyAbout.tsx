// 회사소개 (CompanyAbout.jsx)

import { PageHeader } from "@/components/ui/Card";

// 1. 주요 사업 영역 데이터
const BUSINESS_AREAS = [
  {
    id: "01",
    title: "금융 & 공공 SI / SM",
    description: "인터넷뱅킹 구축, 리스크 관리, 대규모 공공 및 비금융 차세대 시스템 개발",
  },
  {
    id: "02",
    title: "기업신용평가 솔루션",
    description: "기업신용평가 모형 구축, 리스크 분석 컨설팅 및 금융 특화 솔루션 공급",
  },
  {
    id: "03",
    title: "테스트 자동화 (TestRo)",
    description: "테스트 자동화 툴, 강수위험 예측 및 기상/재난 모니터링 특화 서비스",
  },
  {
    id: "04",
    title: "통합 솔루션 & 인프라",
    description: "영상, 무선, 보안, 3D 솔루션 공급 및 기업 ICT 인프라 구축 서비스",
  },
];

// 2. 경영 비전 데이터
const VISIONS = [
  {
    category: "SOCIETY",
    title: "사회적 가치",
    description: "친환경, 윤리 경영, 보편적 사회 규범 준수",
    bgClass: "bg-blue-50 border-blue-100",
    textClass: "text-blue-600",
  },
  {
    category: "CUSTOMER",
    title: "고객 만족",
    description: "합리적·효율적 서비스 및 변함없는 신뢰 구축",
    bgClass: "bg-emerald-50 border-emerald-100",
    textClass: "text-emerald-600",
  },
  {
    category: "EMPLOYEE",
    title: "직원 성과",
    description: "자기 발전 환경 조성 및 공정한 성과 보상",
    bgClass: "bg-indigo-50 border-indigo-100",
    textClass: "text-indigo-600",
  },
];

// 3. 기업 기본 정보 데이터
const COMPANY_INFO = [
  { label: "법인명", value: "(주)아이지오" },
  { label: "대표이사", value: "이오형" },
  { label: "문의전화", value: "02-715-1222" },
  { label: "주소", value: "서울시 영등포구 선유로 49길 23 아이에스비즈타워2차 712호" , wide: true},
];

export default function CompanyAbout() {
  return (
    <section id="page-company-about" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="회사소개"
      />

      {/* 히어로 배너 영역 */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 mb-12 shadow-md relative overflow-hidden mt-4">
        <div className="max-w-7xl relative z-10">
          <span className="text-blue-400 font-bold text-sm tracking-widest uppercase">
            COMPANY PROFILE
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 mb-4 leading-snug">
            변함없는 신뢰와 기술 혁신으로<br />지속 가능한 미래를 만들어갑니다.
          </h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            (주)아이지오는 인터넷뱅킹, 기업신용평가, 리스크 관리 등 금융 SI/SM 핵심 분야에서 축적된 노하우를 바탕으로 공공 및 비금융 분야까지 사업 영역을 확장해 나가는 전문 IT 기업입니다.
          </p>
        </div>
      </div>

      {/* 주요 사업 영역 (Key Business Areas) */}
      <div className="mb-16">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <i className="fa-solid fa-layer-group text-igo-blue"></i>
          주요 사업 영역 (Key Business Areas)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BUSINESS_AREAS.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="text-igo-blue text-2xl font-bold mb-2">{item.id}</div>
              <h4 className="font-bold text-lg mb-2">{item.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 경영 비전 (Corporate Vision) */}
      <div className="mb-16">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <i className="fa-solid fa-bullseye text-igo-blue"></i>
          경영 비전 (Corporate Vision)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VISIONS.map((vision, idx) => (
            <div key={idx} className={`${vision.bgClass} border p-6 rounded-xl text-center`}>
              <span className={`text-xs font-bold tracking-wider ${vision.textClass}`}>
                {vision.category}
              </span>
              <h4 className="text-lg font-bold text-gray-900 my-2">{vision.title}</h4>
              <p className="text-xs text-gray-600">{vision.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 기업 기본 정보 */}
      <div className="bg-gray-100 p-6 rounded-xl border border-gray-200">
        <h4 className="font-bold text-gray-900 mb-4 text-sm">기업 기본 정보</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-gray-700">
          {COMPANY_INFO.map((info) => (
            <div
              key={info.label}
              className={`flex gap-2 ${info.wide ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <strong className="text-gray-900 shrink-0">{info.label}</strong>
              <span>{info.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}