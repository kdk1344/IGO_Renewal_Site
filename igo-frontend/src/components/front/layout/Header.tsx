"use client";

import Link from "next/link";
import Image from "next/image";

// 원본: IGO_Front_Desgin.html <header> (nav-item 드롭다운 구조)
// 경로는 아이지오_웹사이트_메뉴구조도_v1.xlsx Sheet1 (1. 사용자 웹사이트) 기준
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

export default function Header({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/IGO.png" alt="IGO 로고" width={50} height={18} />
          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-xl text-igo-navy leading-none tracking-tight">
              아이지오
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-4">
          {NAV.map((item) =>
            "children" in item ? (
              <div key={item.label} className="relative nav-item py-6 group">
                <button className="flex items-center font-medium text-gray-700 hover:text-igo-600 px-3 py-1">
                  {item.label}
                  <i className="fa-solid fa-chevron-down ml-1.5 text-xs text-gray-400" />
                </button>
                <div className="nav-dropdown absolute top-full left-0 w-48 bg-white border border-gray-100 shadow-lg rounded-b-lg py-2 hidden group-hover:block">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-igo-600"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-gray-700 hover:text-igo-600 px-3 py-1"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex lg:hidden items-center">
          <button
            onClick={onOpenMobileMenu}
            className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
            aria-label="메뉴 열기"
          >
            <i className="fa-solid fa-bars text-2xl" />
          </button>
        </div>
      </div>
    </header>
  );
}
