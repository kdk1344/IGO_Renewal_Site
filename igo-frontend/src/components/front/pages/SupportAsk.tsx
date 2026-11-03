"use client";

import { PageHeader } from "@/components/ui/Card";
import { useState } from "react";
import { publicInquiryApi } from "@/lib/api/inquiry";
import PrivacyModal from "../layout/PrivacyModal";
import Button from "@/components/ui/Button";
import { ApiError } from "@/lib/api/client";
import { AttachFileField } from "@/components/ui/AttachFileField";

export default function SupportAsk() {

  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    inquiryType: "",
    content: "",
    agree: false,
  });
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [files, setFiles] = useState<File[]>([]);

  // 첨부된 파일 삭제 핸들러
  const handleRemoveFile = (indexToRemove: number) => {
    setSelectedFiles((prevFiles) =>
      prevFiles.filter((_, index) => index !== indexToRemove)
    );
  };

  // 제출 기능
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitting(true);
    setResult("idle");
    try {
      await publicInquiryApi.create(form, files);
      setResult("success");
      setForm({ name: "", companyName: "", email: "", phone: "", inquiryType: "", content: "", agree: false });
    } catch (err) {
      setResult("error");
      setErrorMessage(err instanceof ApiError ? err.message : "문의 접수 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
      setFiles([]);
    }
  };

return (
    <section className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">

      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="문의하기"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 mt-4">

        {/* 문의내용 폼 */}
        {result === "success" && (
          <div className="mb-5 bg-emerald-50 border-l-4 border-emerald-500 p-3.5 rounded-r-lg text-xs text-emerald-700 font-medium">
            문의가 정상적으로 접수되었습니다. 담당자가 확인 후 연락드리겠습니다.
          </div>
        )}
        {result === "error" && (
          <div className="mb-5 bg-red-50 border-l-4 border-red-500 p-3.5 rounded-r-lg text-xs text-red-700 font-medium">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">이름 *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="홍길동"
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">회사명</label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => setForm((prev) => ({ ...prev, companyName: e.target.value }))}
                placeholder="(주)아이지오"
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">이메일 *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Example@igo.co.kr"
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">연락처 *</label>
              <input
                type="text"
                required
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="010-1234-5678"
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">문의유형 *</label>
              <input
                type="text"
                required
                placeholder="SI 혹은 SM 혹은 솔루션"
                value={form.inquiryType}
                onChange={(e) => setForm((prev) => ({ ...prev, inquiryType: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs"
              />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">문의 내용 *</label>
            <textarea
              required
              rows={5}
              value={form.content}
              onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="상세 문의 사항을 입력하세요"
              className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              첨부 파일 ({selectedFiles.length}개)
            </label>

            <AttachFileField newFiles={files} onNewFilesChange={setFiles} />

            {/* 업로드된 파일 목록 표시 영역 */}
            {selectedFiles.length > 0 && (
              <ul className="mt-2 space-y-1.5">
                {selectedFiles.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-between text-xs bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200"
                  >
                    <span className="truncate max-w-[80%] text-gray-700">
                      {file.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(index)}
                      className="text-red-500 hover:text-red-700 font-bold ml-2 focus:outline-none"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-gray-600">
              <input
                type="checkbox"
                required
                checked={form.agree}
                onChange={(e) => setForm((prev) => ({ ...prev, agree: e.target.checked }))}
                className="rounded text-igo-600"
              />
              개인정보 수집 및 이용에 동의합니다. *
            </label>
            <button type="button" onClick={() => setPrivacyOpen(true)} className="text-xs text-igo-600 underline font-bold">
              [약관보기]
            </button>
          </div>
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "제출 중..." : "제출하기"}
          </Button>
        </form>
      </div>
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </section>
  );
}

