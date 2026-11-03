"use client";

import { useState } from "react";
import { accountApi } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import Button from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Field";

const ID_PATTERN = /^[a-zA-Z0-9_]{4,20}$/;

export default function CreateAdminModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ adminId: "", adminName: "", email: "", password: "", passwordConfirm: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const set = (key: keyof typeof form, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ID_PATTERN.test(form.adminId)) return setError("아이디는 영문, 숫자, _ 로 4~20자까지 입력할 수 있습니다.");
    if (form.password.length < 8) return setError("비밀번호는 8자 이상이어야 합니다.");
    if (form.password !== form.passwordConfirm) return setError("비밀번호 확인이 일치하지 않습니다.");

    setSaving(true);
    setError(null);
    try {
      await accountApi.create({
        adminId: form.adminId,
        adminName: form.adminName,
        email: form.email || undefined,
        password: form.password,
      });
      setCreatedId(form.adminId);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "계정 발급 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900">관리자 계정 발급</h3>
          <button type="button" onClick={onClose} aria-label="닫기" className="text-slate-400 hover:text-slate-600">
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        {createdId ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-700">
              <strong className="font-mono">{createdId}</strong> 계정이 발급되었습니다. (권한: 하위 관리자)
            </p>
            <p className="text-xs text-slate-500">초기 비밀번호는 담당자에게 직접 전달하세요. 이 화면을 닫으면 다시 확인할 수 없습니다.</p>
            <div className="flex justify-end">
              <Button type="button" onClick={onClose}>
                확인
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

            <div>
              <Label required>아이디</Label>
              <Input required autoComplete="off" value={form.adminId} onChange={(e) => set("adminId", e.target.value)} placeholder="영문, 숫자, _ 4~20자" className="font-mono" />
            </div>
            <div>
              <Label required>이름</Label>
              <Input required maxLength={50} value={form.adminName} onChange={(e) => set("adminName", e.target.value)} />
            </div>
            <div>
              <Label required>초기 비밀번호</Label>
              <Input required type="password" autoComplete="new-password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="8자 이상" />
            </div>
            <div>
              <Label required>비밀번호 확인</Label>
              <Input required type="password" autoComplete="new-password" value={form.passwordConfirm} onChange={(e) => set("passwordConfirm", e.target.value)} />
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
              <Button type="button" variant="secondary" onClick={onClose}>
                취소
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "발급 중..." : "발급"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
