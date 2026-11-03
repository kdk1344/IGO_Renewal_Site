"use client";

import Button from "@/components/ui/Button";

export default function DeleteConfirmModal({
  open,
  itemTitle,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  itemTitle: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-sm overflow-hidden p-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-danger-50 text-danger-500 mx-auto flex items-center justify-center text-xl">
          <i className="fa-solid fa-triangle-exclamation" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">{itemTitle} 영구 삭제</h3>
          <p className="text-xs text-slate-600 mt-1">선택하신 항목을 영구적으로 삭제하시겠습니까?</p>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <Button variant="secondary" onClick={onCancel} className="flex-1">
            취소
          </Button>
          <Button variant="danger-solid" onClick={onConfirm} className="flex-1">
            삭제 실행
          </Button>
        </div>
      </div>
    </div>
  );
}
