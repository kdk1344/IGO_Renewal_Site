import Form from "@/components/admin/modules/faq/Form";

export default function Page({ params }: { params: { id: string } }) {
  return <Form mode="edit" faqId={Number(params.id)} />;
}
