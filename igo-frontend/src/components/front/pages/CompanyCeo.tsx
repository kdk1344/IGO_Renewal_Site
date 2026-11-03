import { PageHeader } from "@/components/ui/Card";
import Image from "next/image";

export default function CompanyCeo() {
  return (
    <section id="page-company-ceo" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader title="CEO 인사말" />

      {/* 본문 메시지 영역 */}
      <div className="text-gray-600 leading-relaxed space-y-6 text-base font-normal mt-4">
        {/* 메인 헤드라인 */}
        <h3 className="text-2xl sm:text-3xl font-serif font-medium text-gray-900 leading-snug mb-8">
          “안녕하십니까?
          <br />
          아이지오 대표이사 이오형입니다.”
        </h3>

        {/* 본문 단락 */}
        <p>아이지오에 홈페이지에 방문하여 주셔서 대단히 감사드립니다.</p>

        <p className="leading-relaxed">
          저희 아이지오는 인터넷뱅킹 시스템 및 신용정보시스템을 구축하는
          <br />
          <strong className="font-bold text-gray-900">
            금융 SI 사업 및 SM 사업, 테스트관리 솔루션 개발 및 공급
          </strong>
          을 위하여
          <br />
          2010년 설립하였으며
          <br />
          풍부한 업무경험과 기술, 하고자 하는 임직원의 열정으로
          <br />
          고객의 신뢰와 사랑 속에 지속적으로 성장하여 왔습니다.
        </p>

        <p className="leading-relaxed">
          2017년을 기점으로 하여 솔루션 사업부를 신설하여 보안, 화상회의, 영상, 3D, 네트워크 등과
          <br />
          관련된 솔루션 제공을 시작하였으며
          <br />
          향후 지속적으로 우수한 제품을 발굴하여 고객에게 제공하고자 합니다.
        </p>

        <p className="leading-relaxed">
          앞으로도 고객의 Needs에 부응하는 최상의 IT서비스를 제공 할 수 있도록
          <br />
          저희 임직원 모두 최선을 다하겠습니다.
        </p>

        <p>
          지속적인 관심과 아낌없는 응원 부탁 드립니다.
          <br />
          감사합니다.
        </p>

        {/* 우측 하단 대표이사명 및 서명 */}
        <div className="pt-12 flex justify-end items-center gap-3">
          <span className="text-gray-700 font-medium text-sm sm:text-base">
            (주)아이지오 대표이사
          </span>
          <div className="relative w-28 h-12 flex items-center justify-center">
            <Image
              src="/sign.png"
              alt="이오형 대표 서명"
              width={110}
              height={45}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}