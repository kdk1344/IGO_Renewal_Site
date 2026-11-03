import Detail from "@/components/admin/modules/career/Detail";

export default function Page({ params }: { params: { id: string } }) {
  return <Detail recruitId={Number(params.id)} />;
}
