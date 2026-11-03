"use client";

import Button from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";
import { Recruit, publicRecruitApi, adminRecruitApi } from "@/lib/api/recruit";
import DataTable, { Column } from "@/components/ui/DataTable";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SearchBar, { SelectOption } from "@/components/ui/SearchBar";
import DeleteConfirmModal from "../../common/DeleteConfirmModal";
import Pagination from "@/components/ui/Pagination";
import { useRouter, useSearchParams } from "next/navigation";

const BASE_PATH = "/admin/career";
const STATUS_LABEL: Record<string, string> = { OPEN: "진행중", CLOSING_SOON: "마감임박", CLOSED: "마감" };
const STATUS_OPTION: SelectOption[] = [
  { value: "OPEN", label: "진행중" },
  { value: "CLOSING_SOON", label: "마감임박" },
  { value: "CLOSED", label: "마감" },
];
const STATUS_COLOR: Record<string, string> = { OPEN: "text-emerald-600", CLOSING_SOON: "text-amber-600", CLOSED: "text-slate-400" };
const PAGE_SIZE = 10;

type Row = Recruit & { id: number };

export default function List() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = useRef(0);

  const page = Number(searchParams.get("page") ?? 0);
  const appliedKeyword = searchParams.get("keyword") ?? "";
  const appliedCondition = searchParams.get("condition") ?? "ALL";

  const [rows, setRows] = useState<Row[]>([]);
  const [keyword, setKeyword] = useState(appliedKeyword);
  const [condition, setCondition] = useState(appliedCondition);
  const [totalElements, setTotalElements] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // URL Query Parameter 변경 시 상태 동기화
  useEffect(() => {
    setKeyword(appliedKeyword);
    setCondition(appliedCondition);
  }, [appliedKeyword, appliedCondition]);

  const buildHref = (p: number, kw: string = appliedKeyword, cat: string = appliedCondition) => {
    const params = new URLSearchParams();
    params.set("page", String(p));
    if (kw) params.set("keyword", kw);
    if (cat) params.set("condition", cat);
    return `/admin/career?${params.toString()}`;
  };

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    try{
      const result = await publicRecruitApi.list({ 
          keyword : appliedKeyword,
          condition: appliedCondition,
          page, 
          size: PAGE_SIZE 
        });
      console.log("API Result:", result);
      if (id !== requestId.current) return;
      setRows(result.content.map((p) => ({ ...p, id : p.recruitId})));
      setTotalElements(result.totalElements);
      setSelected([]);
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [page, appliedKeyword, appliedCondition]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDeleteConfirmed = async () => {
    try{
      await adminRecruitApi.deleteMany(selected);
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
    { header: "번호", width: "w-16", align: "center", hideOnMobile: true, render: (r) => <span className="font-mono">{r.recruitId}</span> },
    { header: "부서", width: "w-16 sm:w-32", hideOnMobile:true, render: (r) => <span className="text-slate-600">{r.department}</span> },
    {
      header: "공고명",
      truncate: true,
      render: (r) => (
        <Link href={`${BASE_PATH}/${r.recruitId}`} className="font-medium text-slate-900 hover:text-primary-600 hover:underline">
          {r.title}
        </Link>
      ),
    },
    { header: "마감일", width: "w-12 sm:w-24", align: "center", render: (r) => <span className="font-mono">{r.endDate ?? "-"}</span> },
    {
      header: "상태",
      width: "w-12 sm:w-20",
      align: "center",
      render: (r) => <span className={`font-semibold ${STATUS_COLOR[r.status]}`}>{STATUS_LABEL[r.status]}</span>,
    },
    {
      header: "관리",
      width: "w-12 sm:w-28",
      align: "center",
      render: (r) => (
        <Button href={`${BASE_PATH}/${r.recruitId}/edit`} variant="secondary" size="sm">
          수정
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="채용공고 목록"
        action={
          <Button href="/admin/career/write" icon="fa-solid fa-plus">
            신규 등록
          </Button>
        }
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <SearchBar 
          selectOption={STATUS_OPTION} 
          selectedOption={condition}
          onSelectChange={setCondition}
          value={keyword} 
          onChange={setKeyword} 
          onSubmit={() => router.push(buildHref(0, keyword, condition))} 
          placeholder="공고명/직군으로 검색"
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
        emptyText="등록된 채용공고가 없습니다."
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
        itemTitle={`채용공고 ${selected.length}건`}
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