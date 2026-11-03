"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminBoardApi, BoardCategory, BoardSaveRequest } from "@/lib/api/board";
import { ApiError } from "@/lib/api/client";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Input, Textarea, Checkbox, FormRow, Select} from "@/components/ui/Field";
import { AttachFileField, ServerAttachFile } from "@/components/ui/AttachFileField";

const BOARD_CODE = "DATA" as const;
const BASE_PATH = "/admin/resources";
const MAX_FILE_SIZE = 20 * 1024 * 1024;

export default function Form({ mode = "create", boardId }: { mode?: "create" | "edit"; boardId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<BoardSaveRequest>({ title: "", content: "", category: "", displayYn: "Y" });
  const [categories, setCategories] = useState<BoardCategory[]>([]);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

    // 서버에 이미 저장된 첨부파일
  const [existingFiles, setExistingFiles] = useState<ServerAttachFile[]>([]);
  // 새로 추가하는 파일 상태 (File[])
  const [newFiles, setNewFiles] = useState<File[]>([]);
  // 삭제할 기존 파일 ID 목록 (서버에 넘겨줄 ID 배열)
  const [deletedFileIds, setDeletedFileIds] = useState<number[]>([]);

  useEffect(() => {
    adminBoardApi.categories(BOARD_CODE).then(setCategories);
  }, []);

  useEffect(() => {
    if (mode === "edit" && boardId) {
      adminBoardApi
        .detail(BOARD_CODE, boardId)
        .then((d) => {
          setForm({
            title: d.title, content: d.content, category: d.category, displayYn: d.displayYn
          });
          // 서버 데이터에 첨부파일 목록(예: d.files)이 있다면 상태 채우기
          if (d.attachFiles) {
            setExistingFiles(d.attachFiles ?? []);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [mode, boardId]);

  const update = <K extends keyof BoardSaveRequest>(key: K, value: BoardSaveRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const tooBig = newFiles.find((f) => f.size > MAX_FILE_SIZE);
    if (tooBig) {
      setError(`"${tooBig.name}" 파일이 ${MAX_FILE_SIZE / 1024 / 1024}MB를 초과합니다.`);
      return;
    }

    setSaving(true);
    setError(null);
    try {
      // 게시글 + 새 파일 + 삭제할 파일 ID를 한 번의 요청(multipart)으로 전송. 삭제/업로드는 서버가 처리한다.
      if (mode === "edit" && boardId) {
        await adminBoardApi.update(BOARD_CODE, boardId, form, newFiles, deletedFileIds);
      } else {
        await adminBoardApi.create(BOARD_CODE, form, newFiles);
      }
      router.push(BASE_PATH);
      router.refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "저장 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  };

  // 기존 파일 삭제 처리
  const handleRemoveExistingFile = (fileId: number) => {
    setExistingFiles((prev) => prev.filter((file) => file.fileId !== fileId));
    setDeletedFileIds((prev) => [...prev, fileId]);
  };

  if (loading) return <div className="p-6 text-center text-sm text-slate-400">불러오는 중...</div>;

  return (
    <div className="space-y-5 max-w-3xl">
      <PageHeader title={mode === "edit" ? "자료실 수정" : "자료실 등록"} />

      {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label required>분류</Label>
            <Select required value={form.category ?? ""} onChange={(e) => update("category", e.target.value)}>
              <option value="">선택 안 함</option>
              {categories.map((c) => (
                <option key={c.categoryId} value={c.categoryName}>
                  {c.categoryName}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label required>제목</Label>
            <Input required value={form.title} onChange={(e) => update("title", e.target.value)} />
          </div>

          <div>
            <Label required>설명</Label>
            <Textarea required rows={6} value={form.content} onChange={(e) => update("content", e.target.value)} />
          </div>

          <div>
            <AttachFileField
              label="첨부파일"
              existingFiles={existingFiles}
              onRemoveExistingFile={handleRemoveExistingFile}
              newFiles={newFiles}
              onNewFilesChange={setNewFiles}
            />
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