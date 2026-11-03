import Detail from "@/components/admin/modules/press/Detail";

export default function Page({ params }: { params: { id: string } }) {
  return <Detail boardId={Number(params.id)} />;
}
