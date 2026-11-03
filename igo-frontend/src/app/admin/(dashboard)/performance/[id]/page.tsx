import Detail from "@/components/admin/modules/performance/Detail";

export default function Page({ params }: { params: { id: string } }) {
  return <Detail perfId={Number(params.id)} />;
}
