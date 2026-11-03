"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminBoardApi, BoardSaveRequest } from "@/lib/api/board";
import { ApiError } from "@/lib/api/client";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Input, Textarea, Checkbox, FormRow} from "@/components/ui/Field";
import { AttachFileField, ServerAttachFile } from "@/components/ui/AttachFileField";

const BOARD_CODE = "PRESS" as const;
const BASE_PATH = "/admin/press";
const MAX_FILE_SIZE = 20 * 1024 * 1024;

export default function Form({ mode = "create", boardId }: { mode?: "create" | "edit"; boardId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<BoardSaveRequest>({
    title: "",
    content: "",
    publisher: "",
    sourceUrl: "",
    pressDate: "",
    displayYn: "Y",
  });
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
    if (mode === "edit" && boardId) {
      adminBoardApi
        .detail(BOARD_CODE, boardId)
        .then((d) =>
          setForm({ title: d.title, content: d.content, publisher: d.publisher, sourceUrl: d.sourceUrl, pressDate: d.pressDate, displayYn: d.displayYn })
        )
        .finally(() => setLoading(false));
    }
  }, [mode, boardId]);

  const update = <K extends keyof BoardSaveRequest>(key: K, value: BoardSaveRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSaving(true);
    setError(null);
    try {
      // 게시글 + 새 파일 + 삭제할 파일 ID를 한 번의 요청(multipart)으로 전송. 삭제/업로드는 서버가 처리한다.
      if (mode === "edit" && boardId) {
        await adminBoardApi.update(BOARD_CODE, boardId, form);
      } else {
        await adminBoardApi.create(BOARD_CODE, form);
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
      <PageHeader title={mode === "edit" ? "보도자료 수정" : "보도자료 등록"} />

      {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label required>제목</Label>
            <Input required value={form.title} onChange={(e) => update("title", e.target.value)} />
          </div>

          <FormRow cols={2}>
            <div>
              <Label required>언론사</Label>
              <Input required value={form.publisher ?? ""} onChange={(e) => update("publisher", e.target.value)} />
            </div>
            <div>
              <Label required>보도일자</Label>
              <Input required type="date" value={form.pressDate ?? ""} onChange={(e) => update("pressDate", e.target.value || undefined)} />
            </div>
          </FormRow>

          <div>
            <Label required>원문 링크</Label>
            <Input required type="url" value={form.sourceUrl ?? ""} onChange={(e) => update("sourceUrl", e.target.value)} placeholder="https://" />
          </div>

          <div>
            <Label required>내용</Label>
            <Textarea required rows={8} value={form.content} onChange={(e) => update("content", e.target.value)} />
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