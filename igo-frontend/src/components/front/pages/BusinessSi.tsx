import Button from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";

// SI 사업 영역 (BusinessSi.jsx)

// 1. SI 사업 진행 과정 (Process) 데이터
const PROCESS_STEPS = [
  { id: "01", title: "요구사항 분석", desc: "고객 업무 및 환경 분석, 사업 범위 정의" },
  { id: "02", title: "분석 · 설계", desc: "시스템 아키텍처, 화면 및 DB 설계" },
  { id: "03", title: "개발", desc: "프로그램 개발 및 단위 테스트 수행" },
  { id: "04", title: "테스트", desc: "통합 테스트 및 사용자 인수 테스트(UAT)" },
  { id: "05", title: "구축 · 오픈", desc: "데이터 이행 및 실 운영 환경 오픈" },
  { id: "06", title: "안정화 · 운영", desc: "오픈 후 안정화 및 SM 유지보수" },
];

// 2. SI 핵심 사업 분야 데이터
const CORE_FIELDS = [
  { title: "인터넷뱅킹", desc: "개인/기업 인터넷뱅킹" },
  { title: "스마트폰뱅킹", desc: "모바일 특화 뱅킹" },
  { title: "금융기관 홈페이지", desc: "대외 웹사이트 구축" },
  { title: "업무시스템", desc: "내부 전산 시스템" },
  { title: "IFRS", desc: "국제회계기준 대응" },
  { title: "기업신용평가모형", desc: "평가 모형 설계/개발" },
  { title: "조기경보시스템", desc: "리스크 사전 탐지" },
  { title: "오픈브라우저 뱅킹", desc: "차세대 웹 표준 뱅킹" },
];

export default function BusinessSi() {
  return (
    <section id="page-biz-si" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="SI (System Integration) 사업"
      />

      {/* 사업 개요 */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 mb-12 shadow-sm mt-4">
        <h3 className="text-xl font-bold text-igo-navy mb-4">
          금융 SI 전문성 기반의 최상 IT 서비스 제공
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          금융 SI 개발사업은 은행, 증권, 보험, 신용카드 등 금융기관과 기타 시스템 통합을 필요로 하는 산업에 대한 업무와 프로세스에 대한 이해를 바탕으로 고객사 제공 패키지 활용 또는 자체 개발하여 제공하는 서비스입니다.
        </p>
        <p className="text-gray-600 text-sm leading-relaxed">
          아이지오는 개인 및 기업 인터넷뱅킹, 오픈 브라우저 기반의 인터넷뱅킹, 모바일 웹/앱 뱅킹 등 웹 및 스마트폰을 이용한 다양한 시스템을 개발하고 있으며 전문인력을 통해 선도적 개발방법론을 적용합니다.
        </p>
      </div>

      {/* SI 사업 진행 과정 (Process) */}
      <div className="mb-16">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          SI 사업 진행 과정 (Process)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {PROCESS_STEPS.map((step) => (
            <div key={step.id} className="bg-slate-50 p-4 rounded-lg border border-gray-200 text-center">
              <div className="font-black text-igo-blue text-sm mb-1">{step.id}</div>
              <h4 className="font-bold text-sm mb-1">{step.title}</h4>
              <p className="text-[11px] text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SI 핵심 사업 분야 */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          SI 핵심 사업 분야
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CORE_FIELDS.map((field, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <strong className="text-sm block text-igo-blue">{field.title}</strong>
              <span className="text-xs text-gray-600">{field.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 하단 기술 스택 및 주요 실적 연결 배너 */}
      <div className="bg-slate-900 text-white p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-base mb-1">사용 기술 스택 (Tech Stack)</h4>
          <p className="text-xs text-gray-400">
            Java, Spring Boot, React, Vue.js, PostgreSQL, Docker, Kubernetes 등
          </p>
        </div>
        <Button href ="/performance?category=SI" variant="accent" className="font-bold whitespace-nowrap shadow">
          SI 주요실적 보기 →
        </Button>
      </div>
    </section>
  );
}