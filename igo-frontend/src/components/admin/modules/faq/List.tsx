"use client";

import Button from "@/components/ui/Button";
import { Badge, PageHeader } from "@/components/ui/Card";
import { Faq,  adminFaqApi, publicFaqApi } from "@/lib/api/faq";
import DataTable, { Column } from "@/components/ui/DataTable";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SearchBar, { SelectOption } from "@/components/ui/SearchBar";
import DeleteConfirmModal from "../../common/DeleteConfirmModal";
import Pagination from "@/components/ui/Pagination";
import { useRouter, useSearchParams } from "next/navigation";

const BASE_PATH = "/admin/faq";
const PAGE_SIZE = 10;

const STATUS_LABEL: Record<string, string> = { OPEN: "진행중", CLOSING_SOON: "마감임박", CLOSED: "마감" };
const CATEGORY_OPTION: SelectOption[] = [
  { value: "SOLUTION", label: "기술/솔루션" },
  { value: "MAINTENANCE", label: "유지보수" },
  { value: "BUSINESS", label: "사업/제안" },
  { value: "PARTNERSHIP", label: "협력" },
];

type Row = Faq & { id: number };

export default function List() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = useRef(0);

  const page = Number(searchParams.get("page") ?? 0);
  const appliedKeyword = searchParams.get("keyword") ?? "";
  const appliedCategory = searchParams.get("category") ?? "";

  const [rows, setRows] = useState<Row[]>([]);
  const [keyword, setKeyword] = useState(appliedKeyword);
  const [category, setCategory] = useState(appliedCategory);
  const [totalElements, setTotalElements] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // URL Query Parameter 변경 시 상태 동기화
  useEffect(() => {
    setKeyword(appliedKeyword);
    setCategory(appliedCategory);
  }, [appliedKeyword, appliedCategory]);

  const buildHref = (p: number, kw: string = appliedKeyword, cat: string = appliedCategory) => {
    const params = new URLSearchParams();
    params.set("page", String(p));
    if (kw) params.set("keyword", kw);
    if (cat) params.set("category", cat);
    return `/admin/faq?${params.toString()}`;
  };

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    try{
      const result = await adminFaqApi.list({ 
          keyword : appliedKeyword,
          category: appliedCategory,
          page, 
          size: PAGE_SIZE 
        });
      if (id !== requestId.current) return;
      setRows(result.content.map((p) => ({ ...p, id : p.faqId})));
      setTotalElements(result.totalElements);
      setSelected([]);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [page, appliedKeyword, appliedCategory]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDeleteConfirmed = async () => {
    try{
      await adminFaqApi.deleteMany(selected);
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
    { header: "번호", width: "w-16", align: "center", hideOnMobile:true, render: (r) => <span className="font-mono">{r.faqId}</span> },
    { header: "분류", width: "w-12 sm:w-32", render: (r) => <span className="text-slate-600">{r.category}</span> },
    {
      header: "질문",
      render: (r) => (
        <Link href={`${BASE_PATH}/${r.faqId}`} className="font-medium text-slate-900 hover:text-primary-600 hover:underline">
          {r.question}
        </Link>
      ),
    },
    {
      header: "노출",
      width: "w-16 sm:w-20",
      align: "center",
      hideOnMobile:true,
      render: (r) => (r.displayYn === "Y" ? <Badge tone="success">노출</Badge> : <Badge tone="neutral">숨김</Badge>),
    },
    {
      header: "관리",
      width: "w-12 sm:w-28",
      align: "center",
      render: (r) => (
        <Button href={`${BASE_PATH}/${r.faqId}/edit`} variant="secondary" size="sm">
          수정
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="FAQ 목록"
        action={
          <Button href={`${BASE_PATH}/write`} icon="fa-solid fa-plus">
            신규 등록
          </Button>
        }
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <SearchBar 
          selectOption={CATEGORY_OPTION} 
          selectedOption={category}
          onSelectChange={setCategory}
          value={keyword} 
          onChange={setKeyword} 
          onSubmit={() => router.push(buildHref(0, keyword, category))} 
          placeholder="질문명으로 검색"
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
        emptyText="등록된 FAQ가 없습니다."
        selectable
        selected={selected}
        onToggleAll={(checked) => setSelected(checked ? rows.map((r) => r.id) : [])}
        onToggleOne={(id, checked) => setSelected((prev) => (checked ? [...prev, id] : prev.filter((v) => v !== id)))}
      />

      <Button disabled={selected.length === 0} variant="danger" size="xm" onClick={() => setDeleteOpen(true)}>
        삭제
      </Button>

      <DeleteConfirmModal
        open={deleteOpen}
        itemTitle={`FAQ ${selected.length}건`}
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