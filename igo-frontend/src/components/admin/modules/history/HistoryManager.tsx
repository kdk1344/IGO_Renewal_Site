"use client";

import Button from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";
import { History, publicHistoryApi, adminHistoryApi } from "@/lib/api/history";
import DataTable, { Column } from "@/components/ui/DataTable";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SearchBar, { SelectOption } from "@/components/ui/SearchBar";
import DeleteConfirmModal from "../../common/DeleteConfirmModal";
import Pagination from "@/components/ui/Pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { Input, Label, Textarea } from "@/components/ui/Field";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const PAGE_SIZE = 10;

type Row = History & { id: number };

export default function List() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = useRef(0);

  const page = Number(searchParams.get("page") ?? 0);
  const appliedKeyword = searchParams.get("keyword") ?? "";

  const [rows, setRows] = useState<Row[]>([]);
  const [form, setForm] = useState({ histYear: "", histMonth: "", content: ""});
  const [modalMode, setModalMode] = useState<"none" | "add" | "edit">("none");
  const [keyword, setKeyword] = useState(appliedKeyword);
  const [totalElements, setTotalElements] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // URL Query Parameter 변경 시 상태 동기화
  useEffect(() => {
    setKeyword(appliedKeyword);
  }, [appliedKeyword]);

  const buildHref = (p: number, kw: string = appliedKeyword) => {
    const params = new URLSearchParams();
    params.set("page", String(p));
    if (kw) params.set("keyword", kw);
    return `/admin/history?${params.toString()}`;
  };

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    try{
      const result = await adminHistoryApi.list({ 
          keyword : appliedKeyword,
          page, 
          size: PAGE_SIZE 
        });
      if (id !== requestId.current) return;
      setRows(result.content.map((p) => ({ ...p, id : p.historyId})));
      setTotalElements(result.totalElements);
      setSelected([]);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [page, appliedKeyword]);

  useEffect(() => {
    load();
  }, [load]);

  const openAdd = () => {
    setForm({ histYear: String(new Date().getFullYear()), histMonth: "", content: "" });
    setEditingId(null);
    setModalMode("add");
  }

  const openEdit = (row : Row) => {
    setForm({ histYear: row.histYear, histMonth: row.histMonth?? "", content: row.content });
    setEditingId(row.historyId);
    setModalMode("edit");
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try{
      if (modalMode === "edit" && editingId) {
        await adminHistoryApi.update(editingId, form);
      } else {
        await adminHistoryApi.create(form);
      }
      setModalMode("none");
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    try{
      await adminHistoryApi.deleteMany(selected);
    } catch(e) {
      alert(e instanceof Error ? e.message : "삭제 중 오류가 발생했습니다.");
      return
    } finally {
      setDeleteOpen(false);
    }
    if (selected.length === rows.length && page > 0) {
      router.push(buildHref(page - 1));
    } else {
      await load();
    }
  };

  const columns: Column<Row>[] = [
    { header: "번호", width: "w-16", align: "center", hideOnMobile: true, render: (r) => <span className="font-mono">{r.historyId}</span> },
    { 
      header: "수행연월", 
      width: "w-16 sm:w-32", 
      align: "center", 
      render: (r) => (
        <span className="font-bold text-slate-800">
          {r.histYear}{r.histMonth ? `-${String(r.histMonth).padStart(2, '0')}` : ""}
        </span>
      ) 
    },
    { header: "내용", render: (r) => <span className="font-medium text-slate-900">{r.content}</span> },
    {
      header: "관리",
      width: "w-12 sm:w-28",
      align: "center",
      render: (r) => (
        <div className="space-x-1">
          <Button variant="secondary" size="sm" onClick={() => openEdit(r)}>
            수정
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="연혁 목록"
        action={
          <Button icon="fa-solid fa-plus" onClick={openAdd}>
            연혁 등록
          </Button>
        }
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <SearchBar 
          value={keyword} 
          onChange={setKeyword} 
          onSubmit={() => router.push(buildHref(0, keyword))} 
          placeholder="내용으로 검색"
        />
        <div className="flex items-center gap-2">
          <div className="text-xs text-slate-500">
            전체 <strong className="text-primary-600">{totalElements}</strong>건
          </div>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        loading={loading}
        emptyText="등록된 연혁이 없습니다."
        selectable
        selected={selected}
        onToggleAll={(checked) => setSelected(checked ? rows.map((r) => r.id) : [])}
        onToggleOne={(id, checked) => setSelected((prev) => (checked ? [...prev, id] : prev.filter((v) => v !== id)))}
      />

      {modalMode !== "none" && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">{modalMode === "add" ? "연혁 등록" : "연혁 수정"}</h3>
              <button onClick={() => setModalMode("none")} className="text-slate-400 hover:text-slate-600">
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            <form onSubmit={handleSave}>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label required>수행연월</Label>
                    <div className="relative">
                      <DatePicker
                        selected={form.histYear && form.histMonth ? new Date(Number(form.histYear), Number(form.histMonth) - 1, 1) : null}
                        onChange={(d: Date | null) =>
                          d && setForm((p) => ({ ...p, histYear: String(d.getFullYear()), histMonth: String(d.getMonth() + 1).padStart(2, "0") }))
                        }
                        showMonthYearPicker
                        withPortal
                        portalId="datepicker-portal"
                        dateFormat="yyyy년 MM월"
                        placeholderText="연/월 선택"
                        wrapperClassName="w-full"
                        className="w-full border border-slate-300 rounded-lg pl-3 pr-10 py-2 text-sm font-mono"
                      />
                      <i className="fa-regular fa-calendar absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
                <div>
                  <Label required>내용</Label>
                  <Textarea required rows={3} value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} />
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200 mt-4">
                <Button type="button" variant="secondary" onClick={() => setModalMode("none")}>
                  취소
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? "저장 중..." : "저장"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Button disabled={selected.length === 0} variant="danger" size="xm" onClick={() => setDeleteOpen(true)}>
        삭제
      </Button>

      <DeleteConfirmModal
        open={deleteOpen}
        itemTitle={`연혁 ${selected.length}건`}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirmed}
      />

      <Pagination
        currentPage={page} // 예: 0
        totalCount={totalElements}          // 전체 게시글 105개
        pageSize={PAGE_SIZE}             // 페이지당 10개씩 (총 11페이지 계산됨)
        pageHref={(p) => buildHref(p)}
      />
    </div>
  );
}