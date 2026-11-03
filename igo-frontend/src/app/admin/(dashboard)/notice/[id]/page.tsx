import Detail from "@/components/admin/modules/notice/Detail";

export default function Page({ params }: { params: { id: string } }) {
  return <Detail boardId={Number(params.id)} />;
}
