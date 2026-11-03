"use client";

import { useState } from "react";
import Link from "next/link";

// 원본: IGO_Front_Desgin.html #mobile-drawer-overlay, #mobile-drawer
const NAV = [
  {
    label: "회사소개",
    children: [
      { label: "CEO인사말", href: "/company/ceo" },
      { label: "회사소개", href: "/company/about" },
      { label: "연혁", href: "/company/history" },
      { label: "조직구성", href: "/company/organization" },
      { label: "오시는길", href: "/company/location" },
    ],
  },
  {
    label: "사업영역",
    children: [
      { label: "SI 사업", href: "/business/si" },
      { label: "SM 사업", href: "/business/sm" },
      { label: "고객사/협력사", href: "/business/partners" },
    ],
  },
  { label: "솔루션", href: "/solution/icc" },
  { label: "주요실적", href: "/performance" },
  {
    label: "뉴스룸",
    children: [
      { label: "공지사항", href: "/news/notice" },
      { label: "보도자료", href: "/news/press" },
      { label: "자료실", href: "/news/resources" },
    ],
  },
  {
    label: "고객지원",
    children: [
      { label: "문의하기", href: "/support/ask" },
      { label: "자주묻는질문", href: "/support/faq" },
    ],
  },
  {
    label: "채용정보",
    children: [
      { label: "채용절차 & 복리후생", href: "/careers/process" },
      { label: "채용공고", href: "/careers/jobs" },
    ],
  },
] as const;

export default function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [accOpen, setAccOpen] = useState<string | null>(null);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed top-0 right-0 w-4/5 max-w-xs h-full bg-white z-50 shadow-2xl flex flex-col justify-between overflow-y-auto transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-igo-navy text-white">
            <div className="font-bold text-lg flex items-center gap-2">
              <span>아이지오</span>
            </div>
            <button onClick={onClose} className="p-1 text-gray-300 hover:text-white" aria-label="닫기">
              <i className="fa-solid fa-xmark text-2xl" />
            </button>
          </div>

          <div className="p-2 divide-y divide-gray-100">
            {NAV.map((item) =>
              "children" in item ? (
                <div key={item.label} className="py-2">
                  <button
                    onClick={() => setAccOpen(accOpen === item.label ? null : item.label)}
                    className="w-full flex items-center justify-between px-3 py-2 text-base font-semibold text-gray-800"
                  >
                    <span>{item.label}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-xs text-gray-400 transition-transform ${
                        accOpen === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {accOpen === item.label && (
                    <div className="pl-4 pr-2 py-1 space-y-1 bg-gray-50 rounded-md">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className="block py-2 text-sm text-gray-600 hover:text-igo-600"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div key={item.href} className="py-2">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block px-3 py-2 text-base font-semibold text-gray-800 hover:text-igo-600"
                  >
                    {item.label}
                  </Link>
                </div>
              )
            )}
          </div>
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 space-y-1">
          <p className="font-bold text-gray-700">(주)아이지오 대표 문의</p>
          <p>
            <i className="fa-solid fa-phone mr-1" /> <a href="tel:02-715-1222">02-715-1222</a>
          </p>
          <p>
            <i className="fa-solid fa-envelope mr-1" /> <a href="mailto:igomaster@igo.co.kr">biz@igo.co.kr</a>
          </p>
        </div>
      </aside>
    </>
  );
}
