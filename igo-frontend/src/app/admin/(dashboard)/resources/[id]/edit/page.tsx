import Form from "@/components/admin/modules/resources/Form";

export default function Page({ params }: { params: { id: string } }) {
  return <Form mode="edit" boardId={Number(params.id)} />;
}
