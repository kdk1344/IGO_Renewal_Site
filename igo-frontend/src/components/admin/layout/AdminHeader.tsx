"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { authApi } from "@/lib/api/auth";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import CreateAdminModal from "../common/CreateAdminModal";


export default function AdminHeader({ onToggleLnb }: { onToggleLnb: () => void }) {
  const router = useRouter();
  const [isSuper, setIsSuper] = useState(false);
  const [newOpen, setNewOpen]  = useState(false);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } finally {
      router.replace("/admin/login");
    }
  };

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const admin = await authApi.me();
        setIsSuper(admin.role === "SUPER");
      } catch {
        setIsSuper(false);
      }
    };

    fetchAdmin();
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-4 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleLnb}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden"
        >
          <i className="fa-solid fa-bars text-lg" />
        </button>

        <Link href="/admin/performance" className="flex items-center gap-2">
          <Image src="/IGO.png" alt="IGO 로고" width={50} height={18} />
          <span className="font-bold text-slate-800 text-base hidden sm:inline">아이지오 관리자</span>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        {isSuper && (
          <Button variant="brand"  className="inline-block text-xs text-slate-500 hover:text-slate-800" onClick={() => setNewOpen(true)}>
            관리자 계정 생성
          </Button>
        )}
        <button
          onClick={handleLogout}
          className="text-xs bg-slate-800 hover:bg-slate-900 text-white px-3 py-1.5 rounded-lg transition font-medium flex items-center gap-1.5"
        >
          <i className="fa-solid fa-right-from-bracket" />
          <span className="hidden sm:inline">로그아웃</span>
        </button>

        {newOpen && <CreateAdminModal onClose={() => setNewOpen(false)} />}
      </div>
    </header>
  );
}
