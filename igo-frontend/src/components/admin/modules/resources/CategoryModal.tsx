"use client";

import { useEffect, useState } from "react";
import { adminBoardApi, BoardCategory } from "@/lib/api/board";
import Button from "@/components/ui/Button";
import { Input } from "@/components/ui/Field";

const BOARD_CODE = "DATA" as const;

export default function CategoryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [categories, setCategories] = useState<BoardCategory[]>([]);
  const [newName, setNewName] = useState("");

  const load = () => adminBoardApi.categories(BOARD_CODE).then(setCategories);

  useEffect(() => {
    if (open) load();
  }, [open]);

  if (!open) return null;

  const handleAdd = async () => {
    if (!newName.trim()) return;
    await adminBoardApi.createCategory(BOARD_CODE, newName.trim());
    setNewName("");
    await load();
  };

  const handleDelete = async (categoryId: number) => {
    await adminBoardApi.deleteCategory(categoryId);
    await load();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden p-6 space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900">분류(카테고리) 관리</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>
        <div className="flex gap-2">
          <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="신규 카테고리명 입력" />
          <Button size="sm" icon="fa-solid fa-plus" onClick={handleAdd}>
            추가
          </Button>
        </div>
        <div className="border border-slate-200 rounded-lg overflow-hidden max-h-64 overflow-y-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 sticky top-0">
              <tr>
                <th className="p-2.5">분류명</th>
                <th className="p-2.5 w-20 text-center">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.length === 0 && (
                <tr>
                  <td colSpan={2} className="p-3 text-center text-slate-400">
                    등록된 분류가 없습니다.
                  </td>
                </tr>
              )}
              {categories.map((c) => (
                <tr key={c.categoryId}>
                  <td className="p-2.5 font-medium text-slate-800">{c.categoryName}</td>
                  <td className="p-2.5 text-center">
                    <Button variant="danger" size="sm" onClick={() => handleDelete(c.categoryId)}>
                      삭제
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-end pt-2 border-t border-slate-200">
          <Button variant="secondary" onClick={onClose}>
            닫기
          </Button>
        </div>
      </div>
    </div>
  );
}
