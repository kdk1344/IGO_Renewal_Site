"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFaqApi, FaqSaveRequest } from "@/lib/api/faq";
import { ApiError } from "@/lib/api/client";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Input, Textarea, Select, Checkbox, FormRow } from "@/components/ui/Field";

const BASE_PATH = "/admin/faq";
const CATEGORY_OPTION = [
  { value: "SOLUTION", label: "기술/솔루션" },
  { value: "MAINTENANCE", label: "유지보수" },
  { value: "BUSINESS", label: "사업/제안" },
  { value: "PARTNERSHIP", label: "협력" },
];

export default function Form({ mode = "create", faqId }: { mode?: "create" | "edit"; faqId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<FaqSaveRequest>({ category: "", question: "", answer: "", displayYn: "Y" });
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "edit" && faqId) {
      adminFaqApi
        .detail(faqId)
        .then((f) => setForm({ category: f.category, question: f.question, answer: f.answer, displayYn: f.displayYn }))
        .finally(() => setLoading(false));
    }
  }, [mode, faqId]);

  const update = <K extends keyof FaqSaveRequest>(key: K, value: FaqSaveRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (mode === "edit" && faqId) {
        await adminFaqApi.update(faqId, form);
      } else {
        await adminFaqApi.create(form);
      }
      router.push(BASE_PATH);
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "저장 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;

  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader title={mode === "edit" ? "FAQ 수정" : "FAQ 등록"} />

      {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label required>분류</Label>
            <Select required value={form.category ?? ""} onChange={(e) => update("category", e.target.value)}>
              <option value="">분류 선택</option>
              {CATEGORY_OPTION.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label required>질문</Label>
            <Input required value={form.question} onChange={(e) => update("question", e.target.value)} />
          </div>

          <div>
            <Label required>답변</Label>
            <Textarea required rows={8} value={form.answer} onChange={(e) => update("answer", e.target.value)} />
          </div>

          <Checkbox label="즉시 노출" checked={form.displayYn === "Y"} onChange={(e) => update("displayYn", e.target.checked ? "Y" : "N")} />

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
            <Button type="button" variant="secondary" onClick={() => router.push(BASE_PATH)}>
              취소
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "저장 중..." : "저장"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}