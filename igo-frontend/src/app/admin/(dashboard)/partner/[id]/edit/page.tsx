import Form from "@/components/admin/modules/partner/Form";

export default function Page({ params }: { params: { id: string } }) {
  return <Form mode="edit" partnerId={Number(params.id)} />;
}
