"use client";

// 원본: IGO_Front_Desgin.html #modal-terms
export default function PrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] flex flex-col shadow-2xl">
        {/* 헤더 */}
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-sm">개인정보처리방침</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        {/* 본문 영역 */}
        <div className="p-4 overflow-y-auto text-xs text-gray-600 space-y-4 leading-relaxed">
          <p>
            회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 개인정보 보호법 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
          </p>

          {/* 제1조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제1조 (개인정보의 처리목적)</strong>
            <p className="ml-2 mb-1">
              <strong>1. 문의 접수 및 답변</strong>
              <br />
              홈페이지 문의하기를 통해 접수된 사업·솔루션 관련 문의 확인, 답변, 연락을 목적으로 개인정보를 처리합니다.
            </p>
            <p className="ml-2">
              <strong>2. 고충 처리</strong>
              <br />
              민원인의 신원 확인, 민원사항 확인, 사실조사를 위한 연락·통지, 처리 결과 통보 등의 목적으로 개인정보를 처리합니다.
            </p>
          </div>

          {/* 제2조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제2조 (개인정보의 처리 및 보유기간)</strong>
            <p className="mb-1">
              ① 회사는 법령에 따른 개인정보 보유·이용 기간 또는 정보주체로부터 개인정보를 수집시에 동의받은 개인정보 보유·이용 기간 내에서 개인정보를 처리·보유합니다.
            </p>
            <p className="mb-1">② 각각의 개인정보 처리 및 보유 기간은 다음과 같습니다.</p>
            <div className="ml-2">
              <p>
                <strong>1. 문의 접수 및 답변 :</strong> 수집일로부터 3년간 보관 후 파기
              </p>
              <p className="text-gray-500 pl-3">
                다만, 다음의 사유에 해당하는 경우에는 해당 사유 종료 시까지
                <br />
                1) 관계 법령 위반에 따른 수사, 조사 등이 진행 중인 경우에는 해당 수사, 조사 종료 시까지
              </p>
            </div>
          </div>

          {/* 제3조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제3조 (정보주체의 권리와 그 행사 방법)</strong>
            <p className="mb-1">
              ① 정보주체는 회사에 대해 언제든지 다음 각 호의 개인정보 보호 관련 권리를 행사할 수 있습니다.
            </p>
            <ol className="list-decimal list-inside ml-3 mb-1 text-gray-500">
              <li>개인정보 열람 요구</li>
              <li>오류 등이 있을 경우 정정 요구</li>
              <li>삭제요구</li>
              <li>처리정지 요구</li>
            </ol>
            <p className="mb-1">
              ② 제1항에 따른 권리 행사는 회사에 대해 서면, 전화, 전자우편, 모사전송(FAX) 등을 통하여 하실 수 있으며 회사는 이에 대해 지체없이 조치하겠습니다.
            </p>
            <p>
              ③ 정보주체가 개인정보의 오류 등에 대한 정정 또는 삭제를 요구한 경우에는 회사는 정정 또는 삭제를 완료할 때까지 당해 개인정보를 이용하거나 제공하지 않습니다.
            </p>
          </div>

          {/* 제4조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제4조 (처리하는 개인정보 항목)</strong>
            <p className="mb-1">회사는 문의하기 서비스 제공을 위하여 다음의 개인정보 항목을 처리하고 있습니다.</p>
            <ul className="list-disc list-inside ml-2 text-gray-500">
              <li>필수항목 : 성명, 이메일, 연락처, 문의내용</li>
              <li>선택항목 : 회사명</li>
            </ul>
          </div>

          {/* 제5조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제5조 (개인정보의 파기)</strong>
            <p className="mb-1">
              ① 회사는 개인정보 보유 기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.
            </p>
            <p className="mb-1">② 개인정보 파기의 절차 및 방법은 다음과 같습니다.</p>
            <div className="ml-2 text-gray-500 space-y-1">
              <p>
                <strong>1. 파기 절차 :</strong> 파기 사유가 발생한 개인정보를 선정하고, 개인정보 보호책임자의 승인을 받아 파기합니다.
              </p>
              <p>
                <strong>2. 파기 방법 :</strong> 전자적 파일 형태로 기록·저장된 개인정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제합니다.
              </p>
            </div>
          </div>

          {/* 제6조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제6조 (개인정보의 안전성 확보조치)</strong>
            <p className="mb-1">회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 하고 있습니다.</p>
            <ol className="list-decimal list-inside ml-2 text-gray-500 space-y-1">
              <li>관리적 조치 : 내부관리계획 수립 및 시행</li>
              <li>기술적 조치 : 개인정보처리시스템에 대한 접근 권한 관리, 비밀번호 암호화 저장(단방향 암호화), 접속기록 보관</li>
              <li>물리적 조치 : 전산실, 자료보관실 등의 접근통제</li>
            </ol>
          </div>

          {/* 제7조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제7조 (개인정보 보호책임자)</strong>
            <p className="mb-2">
              ① 회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만 처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
            </p>
            <div className="bg-gray-50 p-2.5 rounded border border-gray-100 text-gray-700 ml-2 mb-2">
              <p className="font-semibold text-gray-800 mb-1">▶ 개인정보 보호책임자</p>
              <p>성명 : 박연우 / 직책 : 부장 / 연락처 : 010-2708-0615</p>
            </div>
            <p>
              ② 정보주체께서는 회사의 서비스를 이용하시면서 발생한 모든 개인정보 보호 관련 문의, 불만 처리, 피해구제 등에 관한 사항을 개인정보 보호책임자에게 문의하실 수 있습니다. 회사는 정보주체의 문의에 대해 지체없이 답변 및 처리해드릴 것입니다.
            </p>
          </div>

          {/* 제8조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제8조 (개인정보 열람청구)</strong>
            <p className="mb-2">
              정보주체는 개인정보 보호법 제35조에 따른 개인정보의 열람 청구를 아래의 부서에 할 수 있습니다.
            </p>
            <div className="bg-gray-50 p-2.5 rounded border border-gray-100 text-gray-700 ml-2">
              <p className="font-semibold text-gray-800 mb-1">▶ 개인정보 열람청구 접수·처리 부서</p>
              <p>부서명 : SI 사업본부 / 연락처 : 010-2708-0615</p>
            </div>
          </div>

          {/* 제9조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제9조 (권익침해 구제방법)</strong>
            <p className="mb-1">정보주체는 아래의 기관에 대해 개인정보 침해에 대한 피해구제, 상담 등을 문의하실 수 있습니다.</p>
            <ol className="list-decimal list-inside ml-2 text-gray-500 space-y-1">
              <li>개인정보 분쟁조정위원회 : (국번없이) 1833-6972 (www.kopico.go.kr)</li>
              <li>개인정보침해신고센터 : (국번없이) 118 (privacy.kisa.or.kr)</li>
              <li>대검찰청 : (국번없이) 1301 (www.spo.go.kr)</li>
              <li>경찰청 : (국번없이) 182 (ecrm.police.go.kr/minwon/main)</li>
            </ol>
          </div>

          {/* 제10조 */}
          <div>
            <strong className="block text-gray-800 mb-1">제10조 (개인정보 처리방침 시행 및 변경)</strong>
            <p>이 개인정보 처리방침은 2026. 11. 01. 부터 적용됩니다.</p>
          </div>
        </div>

        {/* 푸터 */}
        <div className="p-4 border-t text-right">
          <button onClick={onClose} className="bg-igo-600 text-white font-bold text-xs px-4 py-2 rounded">
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}