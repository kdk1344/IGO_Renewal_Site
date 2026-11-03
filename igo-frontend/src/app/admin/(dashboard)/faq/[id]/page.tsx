import Detail from "@/components/admin/modules/faq/Detail";

export default function Page({ params }: { params: { id: string } }) {
  return <Detail faqId={Number(params.id)} />;
}
