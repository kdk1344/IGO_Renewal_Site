"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";
import { authApi } from "@/lib/api/auth";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [lnbOpen, setLnbOpen] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    let active = true;
    authApi
      .me()
      .then(() => {
        if (active) setChecking(false);
      })
      .catch(() => {
        router.replace("/admin/login");
      });
    return () => {
      active = false;
    };
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
        <i className="fa-solid fa-spinner fa-spin mr-2" /> 로그인 확인 중...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AdminHeader onToggleLnb={() => setLnbOpen((v) => !v)} />
      <div className="flex-1 flex relative">
        <AdminSidebar open={lnbOpen} onNavigate={() => setLnbOpen(false)} />
        <main className="flex-1 min-w-0 p-4 sm:p-6 bg-slate-50">{children}</main>
      </div>
    </div>
  );
}
