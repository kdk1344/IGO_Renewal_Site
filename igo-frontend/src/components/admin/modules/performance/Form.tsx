"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminPerformanceApi, PerformanceCategory, PerformanceSaveRequest } from "@/lib/api/performance";
import { ApiError } from "@/lib/api/client";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Input, Textarea, Select, Checkbox, FormRow } from "@/components/ui/Field";

const BASE_PATH = "/admin/performance";

export default function Form({ mode = "create", perfId }: { mode?: "create" | "edit"; perfId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<PerformanceSaveRequest>({
    category: "SI",
    clientName: "",
    startDate: "",
    endDate: "",
    title: "",
    content: "",
    displayYn: "Y",
  });
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "edit" && perfId) {
      adminPerformanceApi.detail(perfId).then((p) =>
        setForm({ category: p.category, clientName: p.clientName, startDate: p.startDate, endDate: p.endDate, title: p.title, content: p.content, displayYn: p.displayYn })
      ).finally(() => setLoading(false));
    }
  }, [mode, perfId])

  const update = <K extends keyof PerformanceSaveRequest>(key: K, value: PerformanceSaveRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (mode === "edit" && perfId) {
        await adminPerformanceApi.update(perfId, form);
      } else {
        await adminPerformanceApi.create(form);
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
      <PageHeader title={mode === "edit" ? "사업실적 수정" : "사업실적 등록"} />

      {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label required>구분</Label>
            <Select value={form.category} onChange={(e) => update("category", e.target.value as PerformanceCategory)}>
              <option value="SI">SI</option>
              <option value="SM">SM</option>
              <option value="SOLUTION">솔루션</option>
            </Select>
          </div>
          <FormRow cols={2}>
            <div>
              <Label required>수행 시작일</Label>
              <Input type="date" required value={form.startDate} onChange={(e) => update("startDate", e.target.value)} />
            </div>
            <div>
              <Label required>수행 종료일</Label>
              <Input type="date" min={form.startDate || undefined} value={form.endDate ?? ""} onChange={(e) => update("endDate", e.target.value || null)} />
            </div>
          </FormRow>

          <div>
            <Label required>고객사</Label>
            <Input required value={form.clientName} onChange={(e) => update("clientName", e.target.value)} />
          </div>

          <div>
            <Label required>제목</Label>
            <Input required value={form.title} onChange={(e) => update("title", e.target.value)} />
          </div>

          <div>
            <Label required>내용</Label>
            <Textarea rows={8} value={form.content} onChange={(e) => update("content", e.target.value)} />
          </div>

          <Checkbox
            label="즉시 노출"
            checked={form.displayYn === "Y"}
            onChange={(e) => update("displayYn", e.target.checked ? "Y" : "N")}
          />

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