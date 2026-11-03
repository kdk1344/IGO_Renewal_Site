"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import  Image  from "next/image";
import { authApi } from "@/lib/api/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e : React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);
    try { 
      await authApi.login(adminId, password);
      router.push("/admin/performance")
    } catch(err) {
      const message = err instanceof ApiError ? err.message : "로그인 중 오류가 발생했습니다.";
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4 bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200/80 p-8">
        <div className="text-center mb-6">
          <Image className ="inline-flex items-center justify-center" src="/IGO.png" alt="IGO 로고" width={50} height={18} />
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">(주)아이지오</h1>
          <p className="text-xs font-semibold text-slate-500 tracking-wider mt-1 uppercase">
            Integrated Management System
          </p>
        </div>

        {errorMessage && (
          <div className="mb-5 bg-red-50 border-l-4 border-red-500 p-3.5 rounded-r-lg flex items-start gap-3">
            <i className="fa-solid fa-circle-exclamation text-red-500 text-lg mt-0.5" />
            <div className="text-xs text-red-700 font-medium leading-relaxed">{errorMessage}</div>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              아이디 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <i className="fa-regular fa-user text-sm" />
              </span>
              <input
                type="text"
                name="adminId"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="아이디를 입력하세요"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              비밀번호 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <i className="fa-solid fa-lock text-sm" />
              </span>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="비밀번호를 입력하세요"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 text-white font-semibold rounded-lg shadow-md transition text-sm flex justify-center items-center gap-2 mt-2"
          >
            <span>{loading ? "로그인 중..." : "로그인"}</span>
            {!loading && <i className="fa-solid fa-arrow-right-to-bracket text-xs" />}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100 bg-slate-50/80 -mx-8 -mb-8 p-6 rounded-b-2xl">
          <div className="flex items-start gap-2.5 text-slate-600">
            <i className="fa-solid fa-shield-halved text-blue-600 text-sm mt-0.5" />
            <p className="text-[11px] leading-relaxed text-slate-500">
              <strong className="text-slate-700 font-semibold">보안 안내:</strong> 본 시스템은 인가된 관리자만
              접근 가능합니다. 비인가 접근 시 법적 처벌을 받을 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
