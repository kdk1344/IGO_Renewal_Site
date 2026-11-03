import Comp from "@/components/front/pages/NewsPressDetail";

export default function Page({ params }: { params: { id: string } }) {
  return <Comp id={Number(params.id)} />;
}
