import { PageHeader } from "@/components/ui/Card";
import Image from "next/image";

// 원본: IGO_Front_Desgin.html #page-company-org
// 화면설계서: 아이지오_공개화면_화면설계서_v2.pptx / 메뉴구조도: USR-ABT-013
// TODO: 정적 마크업이므로 실제 데이터 바인딩(map, API 연동) 및
//       원본 목업의 onclick 네비게이션(신규 등록/필터/아코디언 등)을 React 상태로 재연결할 것
export default function CompanyOrganization() {
  return (
    <section id="page-company-org" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="조직구성"
      />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-4">
        <p className="text-gray-600 mb-8 text-sm sm:text-base leading-relaxed">
          <strong>(주)아이지오</strong>
          는 고객 지향적인 서비스와 금융에 적합한 솔루션 개발에 부합하도록 조직체계를 갖추고 고객의 다양한 요구사항을 만족하도록 노력하고 있습니다.
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex flex-col items-center">
          {/* PC용 이미지 */}
          <div className="hidden sm:block">
            <Image src="/organ_img.png" alt="조직도 PC" width={980} height={527} />
          </div>
          {/* 모바일용 이미지 */}
          <div className="block sm:hidden">
            <Image src="/organ_img2.png" alt="조직도 모바일" width={400} height={600} />           
          </div>          
        </div>
      </div>
    </section>
  );
}