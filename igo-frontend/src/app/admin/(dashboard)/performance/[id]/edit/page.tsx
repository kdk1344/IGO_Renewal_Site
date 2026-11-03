import Form from "@/components/admin/modules/performance/Form";

export default function Page({ params }: { params: { id: string } }) {
  return <Form mode="edit" perfId={Number(params.id)} />;
}
