import Comp from "@/components/front/pages/NewsResourcesDetail";

export default function Page({ params }: { params: { id: string } }) {
  return <Comp id={Number(params.id)} />;
}
