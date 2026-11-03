"use client";

import Button from "@/components/ui/Button";
import { Badge, PageHeader } from "@/components/ui/Card";
import { adminBoardApi, BoardListItem, publicBoardApi } from "@/lib/api/board";
import DataTable, { Column } from "@/components/ui/DataTable";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SearchBar, { SelectOption } from "@/components/ui/SearchBar";
import DeleteConfirmModal from "../../common/DeleteConfirmModal";
import Pagination from "@/components/ui/Pagination";
import { useRouter, useSearchParams } from "next/navigation";

const BOARD_CODE = "PRESS" as const;
const BASE_PATH = "/admin/press";
const PAGE_SIZE = 10;

type Row = BoardListItem & { id: number; no:number;};
type SearchCondition = "TITLE" | "CONTENT";

const CONDITION_OPTIONS: SelectOption[] = [
  { value: "TITLE", label: "제목" },
  { value: "CONTENT", label: "내용" },
];

export default function List() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestId = useRef(0);

  const page = Number(searchParams.get("page") ?? 0);
  const appliedKeyword = searchParams.get("keyword") ?? "";
  const appliedCondition = (searchParams.get("condition") as SearchCondition) || "ALL";
  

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

  const buildHref = (p: number, kw: string = appliedKeyword, con: string = appliedCondition) => {
    const params = new URLSearchParams();
    params.set("page", String(p));
    if (kw) params.set("keyword", kw);
    if (con) params.set("condition", con);
    return `/admin/press?${params.toString()}`;
  };

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    try{
      const result = await adminBoardApi.list(BOARD_CODE, {
          keyword : appliedKeyword || undefined,
          condition: appliedCondition || "ALL",
          page, 
          size: PAGE_SIZE 
        });
      if (id !== requestId.current) return; // 최신 요청이 있으면 버림
      const mappedRows: Row[] = result.content.map((r, i) => ({
        ...r,
        id: r.boardId,
        no: result.totalElements - result.number * result.size - i,
      }));

      //setRows(result.content.map((p) => ({ ...p, id : p.boardId})));
      setRows(mappedRows);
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
      await adminBoardApi.deleteMany(BOARD_CODE, selected);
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
    { header: "번호", width: "w-16", align: "center", hideOnMobile:true, render: (r) => <span className="font-mono">{r.no}</span> },
    {
      header: "제목",
      truncate: true,
      render: (r) => (
        <Link href={`${BASE_PATH}/${r.boardId}`} className="font-medium text-slate-900 hover:text-primary-600 hover:underline">
          {r.title}
        </Link>
      ),
    },
    { header: "언론사", width: "w-16 sm:w-32", render: (r) => <span className="text-slate-600">{r.publisher}</span> },
    { header: "조회수", width: "w-20", align: "center", hideOnMobile:true, render: (r) => <span className="font-mono">{r.viewCount}</span> },
    {
      header: "노출",
      width: "w-20",
      align: "center",
      hideOnMobile:true,
      render: (r) => (r.displayYn === "Y" ? <Badge tone="success">노출</Badge> : <Badge tone="neutral">숨김</Badge>),
    },
    {
      header: "관리",
      width: "w-12 sm:w-28",
      align: "center",
      render: (r) => (
        <Button href={`${BASE_PATH}/${r.boardId}/edit`} variant="secondary" size="sm">
          수정
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="보도자료 목록"
        action={
          <Button href="/admin/press/write" icon="fa-solid fa-plus">
            신규 등록
          </Button>
        }
      />

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <SearchBar 
          selectOption={CONDITION_OPTIONS} 
          selectedOption={condition}
          onSelectChange={(v) => setCondition(v as SearchCondition)}
          value={keyword} 
          onChange={setKeyword} 
          onSubmit={() => router.push(buildHref(0, keyword, condition))} 
          placeholder="제목/내용으로 검색"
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
        emptyText="등록된 보도자료가 없습니다."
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
        itemTitle={`보도자료 ${selected.length}건`}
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