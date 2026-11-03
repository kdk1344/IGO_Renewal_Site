"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminPartnerApi, PartnerCategory, PartnerSaveRequest } from "@/lib/api/partner";
import { ApiError } from "@/lib/api/client";
import { Card, PageHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Label, Input, Textarea, Checkbox, FormRow, Select} from "@/components/ui/Field";
import { AttachFileField, ServerAttachFile } from "@/components/ui/AttachFileField";

const BASE_PATH = "/admin/partner";
const MAX_FILE_SIZE = 20 * 1024 * 1024;

export default function Form({ mode = "create",  partnerId}: { mode?: "create" | "edit"; partnerId?: number }) {
  const router = useRouter();
  const [form, setForm] = useState<PartnerSaveRequest>({ partnerName: "", category: "CLIENT", importantYn: "N" });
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
    if (mode === "edit" && partnerId) {
      adminPartnerApi
        .list({ size: 200 })
        .then((page) => {
          const found = page.content.find((p) => p.partnerId === partnerId);
          if (found) {
            setForm({ partnerName: found.partnerName, category: found.category, importantYn: found.importantYn as "Y" | "N", });
          if (found.files) {
            const idsToDelete = found.files.map((file) => file.fileId);
            setDeletedFileIds(idsToDelete);
            setExistingFiles([]);
          }
          }
        })
        .finally(() => setLoading(false));
    }
  }, [mode, partnerId]);

  const update = <K extends keyof PartnerSaveRequest>(key: K, value: PartnerSaveRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const tooBig = newFiles.find((f) => f.size > MAX_FILE_SIZE);
    if (tooBig) {
      setError(`"${tooBig.name}" 파일이 ${MAX_FILE_SIZE / 1024 / 1024}MB를 초과합니다.`);
      return;
    }

     const body = { ...form, logoPath: newFiles[0] ? `/${newFiles[0].name}` : form.logoPath };

    setSaving(true);
    setError(null);
    try {
      // 게시글 + 새 파일 + 삭제할 파일 ID를 한 번의 요청(multipart)으로 전송. 삭제/업로드는 서버가 처리한다.
      if (mode === "edit" && partnerId) {
        await adminPartnerApi.update(partnerId, body, newFiles, deletedFileIds);
      } else {
        await adminPartnerApi.create(body, newFiles);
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
    <div className="space-y-5 max-w-2xl">
      <PageHeader title={mode === "edit" ? "협력사 수정" : "협력사 등록"} />

      {error && <div className="bg-danger-50 border-l-4 border-danger-500 p-3 text-xs text-danger-700 rounded-r">{error}</div>}

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label required>회사명</Label>
            <Input required value={form.partnerName} onChange={(e) => update("partnerName", e.target.value)} />
          </div>

          <FormRow cols={2}>
            <div>
              <Label>구분</Label>
              <Select value={form.category} onChange={(e) => update("category", e.target.value as PartnerCategory)}>
                <option value="CLIENT">고객사</option>
                <option value="PARTNER">협력사</option>
              </Select>
            </div>
            <div className="flex items-end pb-2.5">
              <Checkbox
                label="화면 우선 노출 (최대 20개 권장)"
                checked={form.importantYn === "Y"}
                onChange={(e) => update("importantYn", e.target.checked ? "Y" : "N")}
              />
            </div>
          </FormRow>

          <div>
            <p className="text-[11px] text-slate-400 mt-1">
              <AttachFileField
                required
                label="로고 경로"
                multiple={false}
                existingFiles={existingFiles}
                newFiles={newFiles}
                onNewFilesChange={(files) => setNewFiles(files.slice(-1))}
              />
            </p>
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