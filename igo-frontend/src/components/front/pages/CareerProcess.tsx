import { PageHeader } from "@/components/ui/Card";

export default function CareerProcess() {
  return (
    <section id="page-career-process" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="채용절차 & 복리후생"
      />

      {/* 채용 프로세스 섹션 */}
        <div className="mb-16 mt-4">
          <h3 className="text-xl font-bold text-gray-900 mb-6">채용 프로세스</h3>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-xs font-bold text-igo-blue">STEP 01</span>
              <h4 className="font-bold text-sm my-1">서류전형</h4>
              <span className="text-[10px] text-gray-400">약 1주 소요</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-xs font-bold text-igo-blue">STEP 02</span>
              <h4 className="font-bold text-sm my-1">1차 실무면접</h4>
              <span className="text-[10px] text-gray-400">약 1주 소요</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-xs font-bold text-igo-blue">STEP 03</span>
              <h4 className="font-bold text-sm my-1">2차 임원면접</h4>
              <span className="text-[10px] text-gray-400">약 3일 소요</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-xs font-bold text-igo-blue">STEP 04</span>
              <h4 className="font-bold text-sm my-1">처우협의</h4>
              <span className="text-[10px] text-gray-400">약 3일 소요</span>
            </div>
            <div className="bg-indigo-900 text-white p-4 rounded-xl shadow-sm">
              <span className="text-xs font-bold text-emerald-300">STEP 05</span>
              <h4 className="font-bold text-sm my-1">최종합격/입사</h4>
              <span className="text-[10px] text-indigo-200">개별 안내</span>
            </div>
          </div>
        </div>

      {/* 복리후생 섹션 */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-6">복리후생</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="font-bold text-sm text-gray-900 mb-1">
              <i className="fa-solid fa-heart-pulse text-red-500 mr-1.5"></i> 보험/검진
            </h4>
            <p className="text-xs text-gray-600">4대보험 가입 및 연 1회 종합건강검진 지원</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="font-bold text-sm text-gray-900 mb-1">
              <i className="fa-solid fa-gift text-purple-500 mr-1.5"></i> 경조사 지원
            </h4>
            <p className="text-xs text-gray-600">경조금 및 유급휴가 부여</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="font-bold text-sm text-gray-900 mb-1">
              <i className="fa-solid fa-plane text-blue-500 mr-1.5"></i> 연차/휴가
            </h4>
            <p className="text-xs text-gray-600">연 15일 이상, 반차 자유 사용</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            <h4 className="font-bold text-sm text-gray-900 mb-1">
              <i className="fa-solid fa-graduation-cap text-indigo-500 mr-1.5"></i> 교육 지원
            </h4>
            <p className="text-xs text-gray-600">자기계발비, 도서구입비 및 교육비 지원</p>
          </div>
        </div>
      </div>
    </section>
  );
}