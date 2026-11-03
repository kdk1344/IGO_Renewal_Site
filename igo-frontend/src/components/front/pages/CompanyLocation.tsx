import { PageHeader } from "@/components/ui/Card";
import KakaoMap from "@/components/ui/Map";

// 오시는 길 (CompanyLocation.jsx)
export default function CompanyLocation() {
  return (
    <section id="page-company-location" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="오시는길"
      />

      {/* 지도 영역 */}
      <div className="bg-slate-100 rounded-2xl h-72 sm:h-80 border border-gray-300 relative overflow-hidden mb-8 shadow-sm w-full mt-4">
        <KakaoMap />
      </div>

      {/* 상세 안내 정보 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 대중교통 안내 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
            <i className="fa-solid fa-bus text-igo-blue"></i> 대중교통 이용 안내
          </h3>
          <div>
            <span className="inline-block bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded mb-1">
              지하철
            </span>
            <p className="text-sm text-gray-700">
              9호선 선유도역 하차 도보 5분 거리
            </p>
          </div>
          <div>
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded mb-1">
              버스
            </span>
            <p className="text-xs text-gray-600">
              <strong className="text-gray-800">간선:</strong> 603, 605
            </p>
            <p className="text-xs text-gray-600">
              <strong className="text-gray-800">지선:</strong> 5620, 6514, 6620, 6623
            </p>
            <p className="text-xs text-gray-600">
              <strong className="text-gray-800">좌석/마을:</strong> 700 / 영등포02
            </p>
          </div>
        </div>

        {/* 연락처 정보 */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
            <i className="fa-solid fa-phone text-igo-blue"></i> 연락처 정보
          </h3>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-start">
              <strong className="text-gray-900 w-20 shrink-0">주소:</strong>
              <div>
                <p>(07208) 서울 영등포구 선유로49길 23 아이에스비즈타워2차 712호</p>
                <p className="text-xs text-gray-400 mt-0.5">(지번: 양평동 4가 80)</p>
              </div>
            </div>
            <p>
              <strong className="text-gray-900 w-20 inline-block">전화번호:</strong>
              02-715-1222, 070-4618-3049
            </p>
            <p>
              <strong className="text-gray-900 w-20 inline-block">팩스번호:</strong>
              070-4325-1079
            </p>
            <p>
              <strong className="text-gray-900 w-20 inline-block">E-mail:</strong>
              biz@igo.co.kr
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
