import Form from "@/components/admin/modules/career/Form";

export default function Page({ params }: { params: { id: string } }) {
  return <Form mode="edit" recruitId={Number(params.id)} />;
}
