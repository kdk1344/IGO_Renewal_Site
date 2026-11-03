"use client";

import { useState } from "react";
import Link from "next/link";
import PrivacyModal from "./PrivacyModal";
// import PrivacyModal from "./PrivacyModal";

// 원본: IGO_Front_Desgin.html <footer>
export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  
  return (
    <footer className="bg-igo-navy text-gray-400 border-t border-slate-800 text-xs mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 mb-6 gap-4">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <span className="bg-igo-600 text-white text-xs font-black px-2 py-1 rounded">IGO</span>
            <span>(주)아이지오</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-300">
            <Link href="/company/location" className="hover:text-white">
              오시는길
            </Link>
            <span>·</span>
            <Link href="/support/ask" className="hover:text-white">
              고객지원
            </Link>
            <span>·</span>
            <button onClick={() => setPrivacyOpen(true)} className="hover:text-white">
              개인정보처리방침
            </button>
          </div>
        </div>

        <div className="space-y-1 leading-relaxed text-gray-400">
          <p>서울시 영등포구 선유로 49길 23 아이에스비즈타워2차 712호 | 대표이사 : 이오형 | 사업자등록번호 : 105-87-49686</p>
          <p>
            대표전화 : <a href="tel:02-715-1222">02-715-1222</a> |
            제품지원 문의 : 02-715-1222 | 
            E-mail : <a href="mailto:igomaster@igo.co.kr">biz@igo.co.kr</a>
          </p>
          <p className="text-[11px] text-gray-500 pt-3">Copyright &copy; (주)아이지오 All Rights Reserved.</p>
        </div>
      </div>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  );
}
