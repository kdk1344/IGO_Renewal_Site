import { PageHeader } from "@/components/ui/Card";

// 1. 주요 특징 데이터
const FEATURES = [
  {
    title: "검증된 금융급 아키텍처",
    description: "국내외 대형 은행/카드사 적용, 300명 이상 동시 개발 프로젝트 검증 완료",
  },
  {
    title: "양방향 설계-소스 자동 연동",
    description: "설계서 기반 소스 코드 자동 생성 및 역모델링 지원",
  },
];

// 2. 주요 장점 데이터
const ADVANTAGES = [
  {
    title: "독보적 무중단 Hot Deploy (특허)",
    description: "운영 중 서비스 중단 없는 실시간 모듈 변경 및 무결성 확보",
  },
  {
    title: "개발 생산성 및 품질 자동화",
    description: "GUI 통합 개발 환경 제공 및 쿼리/DTO 자동 생성",
  },
];

// 3. 주요기능 데이터
const MAIN_FUNCTIONS = [
  {
    title: "Service Flow & GUI 개발도구",
    description: "Service Flow Designer기반 로직 가시화, Excel 기반 자원 정의 및 일괄 Import 지원",
  },
  {
    title: "지능형 런타임 장애 대응",
    description: "진보된 Timeout: 실행 중인 지연 SQL자동 중단, Max Record 제어: 데이터 폭주 및 과부하 방지, 동적/선별적 디버그 로그 레벨 관리",
  },
];

// 4. 차별점 데이터
const DIFFERENCE_POINTS = [
  {
    title: "자동 영향도 분석 & 트레이싱",
    description: "어플리케이션 리소스와 DB 간 영향도 자동 추적, 시스템 변경 관리 효율성 및 정밀성 극대화, 웹 기반 어드민(이미지/서비스) 지원",
  },
  {
    title: "금융 16년 노하우 & 전문 인력",
    description: "15명 이상의 프레임워크 전담 R&D 전문 연구진, 신속한 밀착 기술 지원 및 유지보수 체계 제공",
  },
];

export default function SolutionIcc() {
  return (
    <section id="page-sol-icc" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="ICC 프레임워크"
      />

      {/* 히어로 배너 */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-8 mb-12 shadow-md mt-4">
        <span className="text-xs font-bold text-blue-300 uppercase tracking-widest">
          ENTERPRISE DEVELOPMENT FRAMEWORK
        </span>
        <h3 className="text-2xl font-bold mt-2 mb-3">
          ICC (IGO Cloud-Native System Framework)
        </h3>
        <p className="text-sm text-blue-100 max-w-3xl leading-relaxed">
          대규모 미션 크리티컬 금융/공공 시스템을 위한 고성능 표준 아키텍처. 완벽한 개발 생산성 및 모듈식 아키텍처를 제공합니다.
        </p>
      </div>

      {/* 주요 특징 및 장점 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* 주요 특징 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-900 border-b pb-3 text-igo-blue">
            주요 특징
          </h3>
          <div className="space-y-3">
            {FEATURES.map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                <h4 className="font-bold text-xs text-gray-900">{item.title}</h4>
                <p className="text-[11px] text-gray-600 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 주요 장점 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-900 border-b pb-3 text-emerald-600">
            주요 장점
          </h3>
          <div className="space-y-3">
            {ADVANTAGES.map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                <h4 className="font-bold text-xs text-gray-900">{item.title}</h4>
                <p className="text-[11px] text-gray-600 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* 주요 기능 및 차별점 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* 주요 기능 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-900 border-b pb-3 text-igo-blue">
            주요 기능
          </h3>
          <div className="space-y-3">
            {MAIN_FUNCTIONS.map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                <h4 className="font-bold text-xs text-gray-900">{item.title}</h4>
                <p className="text-[11px] text-gray-600 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 주요 장점 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-900 border-b pb-3 text-emerald-600">
            주요 차별점
          </h3>
          <div className="space-y-3">
            {DIFFERENCE_POINTS.map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                <h4 className="font-bold text-xs text-gray-900">{item.title}</h4>
                <p className="text-[11px] text-gray-600 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}