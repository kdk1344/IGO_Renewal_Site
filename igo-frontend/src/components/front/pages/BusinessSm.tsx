import Button from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";
import Image from "next/image";

// SM 사업 영역 (BusinessSm.jsx)

// 1. 세부 운영 관리 체계 데이터
const MANAGEMENT_SYSTEMS = [
  {
    icon: "fa-triangle-exclamation text-amber-500",
    title: "장애 관리",
    desc: "장애 발생 시 긴급지원 및 신속 복구 수행",
  },
  {
    icon: "fa-bug text-red-500",
    title: "문제 관리",
    desc: "유사장애 재발 방지 및 근본 원인 분석",
  },
  {
    icon: "fa-sliders text-blue-500",
    title: "변경 관리",
    desc: "요구사항 및 우선순위 위험 영향도 평가",
  },
  {
    icon: "fa-right-to-bracket text-emerald-500",
    title: "이행 관리",
    desc: "변경사항 점검 및 사전 통지 후 안전 이행",
  },
  {
    icon: "fa-code-branch text-purple-500",
    title: "형상 관리",
    desc: "IT 구성요소 상태 최신화 및 최신 정보 제공",
  },
];

// 2. SM 핵심 강점 데이터
const CORE_STRENGTHS = [
  {
    title: "높은 수준의 업무 이해도",
    desc: "다양한 시스템 구축 경험으로 업무 및 IT 환경을 명확히 이해",
  },
  {
    title: "풍부한 유지보수 경험",
    desc: "주요 대형 금융 기관 유지보수 및 분야별 전문 인력 보유",
  },
  {
    title: "시너지 극대화 인력 구성",
    desc: "원천 기술 보유 및 연구소 인력 비상 대응팀 즉각 가동",
  },
  {
    title: "검증된 사업관리 역량",
    desc: "다수 금융 프로젝트를 통한 체계적 사업 관리 검증",
  },
];

// 3. 운영전략, 운영관리 프로세스 이미지
const DIAGRAMS = [
  {
    title: "운영 전략",
    alt: "운영 전략 다이어그램: 안정성, 운영효율성, 신속성 3대 목표별 실행 전략",
    desktop: { src: "/sm_1.jpg", width: 771, height: 516 },
    mobile: { src: "/sm_3.jpg", width: 469, height: 700 }, 
  },
  {
    title: "운영 관리 프로세스",
    alt: "운영 관리 프로세스 구조도: 오류·SR 요청이 IT서비스부 담당자를 거쳐 장애·문제·변경·릴리즈·형상 관리로 연결",
    desktop: { src: "/sm_2.jpg", width: 804, height: 359 },
    mobile: { src: "/sm_4.jpg", width: 479, height: 641 }, 
  }
];

export default function BusinessSm() {
  return (
    <section id="page-biz-sm" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="SM (System Maintenance) 사업"
      />

      {/* 개요 */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 mb-12 shadow-sm mt-4">
        <h3 className="text-xl font-bold text-emerald-700 mb-4">
          안정적인 IT 시스템 위탁운영 서비스
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          급변하는 IT 기술 인력 확보 및 체계적인 업무시스템 관리가 필요한 경우, 안정적인 운영 서비스를 제공합니다. IT업무 위탁운영 경험을 통해 IT운영 체계를 고도화하여 운영비용 절감 및 IT 경쟁력을 도모합니다.
        </p>
      </div>

      {/* 운영 전략 / 운영 관리 프로세스 */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 shadow-sm mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {DIAGRAMS.map((d) => (
            <div key={d.title}>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{d.title}</h3>

              {/* 데스크톱용 */}
              <Image
                src={d.desktop.src}
                alt={d.alt}
                width={d.desktop.width}
                height={d.desktop.height}
                className="hidden lg:block w-full h-auto"
              />
              {/* 모바일·태블릿용 */}
              <Image
                src={d.mobile.src}
                alt={d.alt}
                width={d.mobile.width}
                height={d.mobile.height}
                className="lg:hidden w-full max-w-md h-auto mx-auto"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 세부 운영 관리 체계 */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          세부 운영 관리 체계
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MANAGEMENT_SYSTEMS.map((item, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <h4 className="font-bold text-base text-gray-900 mb-2 flex items-center gap-2">
                <i className={`fa-solid ${item.icon}`}></i>
                {item.title}
              </h4>
              <p className="text-xs text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* 기대효과 */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 mb-12 flex items-start gap-4 shadow-md">
        <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-blue-300 text-xl">
          <i className="fa-solid fa-chart-line"></i>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">기대 효과 (Core Value)</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            서비스 요청 접수부터 완료 통보까지의 전 과정을 효과적으로 통제하고 관리하여, 기업의 IT 운영 효율성을 극대화합니다.
          </p>
        </div>
      </div>

      {/* SM 핵심 강점 */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          SM 핵심 강점
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_STRENGTHS.map((strength, idx) => (
            <div key={idx} className="bg-emerald-50 border border-emerald-100 p-5 rounded-xl">
              <h4 className="font-bold text-emerald-900 text-sm mb-1">
                {strength.title}
              </h4>
              <p className="text-xs text-emerald-700">{strength.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 실적 보기 버튼 */}
      <div className="text-center">
        <Button href="/performance?category=SM"  variant="brand" className="font-bold shadow">
          SM 주요실적 보기 →
        </Button>
      </div>
    </section>
  );
}