"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminRecruitApi, publicRecruitApi, RecruitSaveRequest } from "@/lib/api/recruit";
import { ApiError } from "@/lib/api/client";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Input, Checkbox, FormRow } from "@/components/ui/Field";
import RichTextEditor from "@/components/ui/RichTextEditor";
import { uploadEditorImage } from "@/lib/api/file";

const BASE_PATH = "/admin/career";

export default function Form({ mode = "create", recruitId }: { mode?: "create" | "edit"; recruitId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<RecruitSaveRequest>({
    title: "",
    department: "",
    careerType: "",
    endDate: "",
    content: "",
    applyUrl: "",
    displayYn: "Y",
  });
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === "edit" && recruitId) {
      publicRecruitApi
        .detail(recruitId)
        .then((r) =>
          setForm({ title: r.title, department: r.department, careerType: r.careerType, endDate: r.endDate, content: r.content, applyUrl: r.applyUrl })
        )
        .finally(() => setLoading(false));
    }
  }, [mode, recruitId]);

  const update = <K extends keyof RecruitSaveRequest>(key: K, value: RecruitSaveRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 2. 유효성 검사 실패 시 에러 설정 후 진행 중단
    if (!form.content || !form.content.trim()) {
      setError("내용을 입력해주세요.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      if (mode === "edit" && recruitId) {
        await adminRecruitApi.update(recruitId, form);
      } else {
        await adminRecruitApi.create(form);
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
      <PageHeader title={mode === "edit" ? "채용공고 수정" : "채용공고 등록"} />

      {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label required>공고명</Label>
            <Input required value={form.title} onChange={(e) => update("title", e.target.value)} />
          </div>

          <FormRow cols={2}>
            <div>
              <Label required>부서</Label>
              <Input required value={form.department} onChange={(e) => update("department", e.target.value)} />
            </div>
            <div>
              <Label>경력조건</Label>
              <Input required value={form.careerType ?? ""} onChange={(e) => update("careerType", e.target.value)} placeholder="예: 경력 3년 이상" />
            </div>
          </FormRow>

          <FormRow cols={2}>
            <div>
              <Label>마감일</Label>
              <Input type="date" value={form.endDate ?? ""} onChange={(e) => update("endDate", e.target.value || undefined)} />
              <p className="text-[11px] text-slate-400 mt-1">마감 3일 전부터 자동으로 &quot;마감임박&quot;으로 표시됩니다.</p>
            </div>
            <div>
              <Label required>지원 링크</Label>
              <Input required type="url" value={form.applyUrl ?? ""} onChange={(e) => update("applyUrl", e.target.value)} placeholder="https://" />
            </div>
          </FormRow>

          <div>
            <Label required>상세 내용</Label>
            <RichTextEditor value={form.content ?? ""} onChange={(html) => update("content", html)} onUploadImage={uploadEditorImage}/>
          </div>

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