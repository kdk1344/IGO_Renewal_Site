"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { key: "prf", label: "사업실적 관리", href: "/admin/performance", icon: "fa-solid fa-chart-line" },
  { key: "ntc", label: "공지사항 관리", href: "/admin/notice", icon: "fa-solid fa-bullhorn" },
  { key: "prs", label: "보도자료 관리", href: "/admin/press", icon: "fa-regular fa-newspaper" },
  { key: "res", label: "자료실 관리", href: "/admin/resources", icon: "fa-solid fa-folder-open" },
  { key: "car", label: "채용공고 관리", href: "/admin/career", icon: "fa-solid fa-briefcase" },
  { key: "faq", label: "FAQ 관리", href: "/admin/faq", icon: "fa-solid fa-circle-question" },
  { key: "ptn", label: "협력사 관리", href: "/admin/partner", icon: "fa-solid fa-handshake" },
  { key: "his", label: "연혁 관리", href: "/admin/history", icon: "fa-solid fa-timeline" },
] as const;

export default function AdminSidebar({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      id="sidebar-lnb"
      className={`w-64 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col border-r border-slate-800 transition-all duration-300 absolute md:relative z-20 h-full min-h-[calc(100vh-98px)] ${
        open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="p-4 bg-slate-800/60 border-b border-slate-800 flex items-center gap-3 md:hidden">
        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
          A
        </div>
        <div className="text-xs overflow-hidden">
          <div className="font-semibold text-white">최고관리자</div>
          <div className="text-slate-400 truncate">admin@igo.co.kr</div>
        </div>
      </div>

      <div className="px-5 py-3.5 text-xs font-bold text-slate-400 tracking-wider uppercase border-b border-slate-800/50 flex items-center justify-between">
        <span>관리자 메뉴</span>
        <i className="fa-solid fa-sliders text-slate-500" />
      </div>

      <nav className="flex-1 px-3 py-3 space-y-1 text-sm font-medium custom-scrollbar overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={onNavigate}
              className={`nav-item flex items-center gap-2 px-3 py-2.5 rounded-lg transition ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <i className={`${item.icon} w-6 text-center ${active ? "" : "text-slate-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500">
        &copy; (주)아이지오 All Rights Reserved.
      </div>
    </aside>
  );
}
