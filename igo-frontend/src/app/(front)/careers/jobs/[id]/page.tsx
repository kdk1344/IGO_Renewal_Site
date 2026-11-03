import CareerJobDetail from "@/components/front/pages/CareerJobDetail";

export default function Page({ params }: { params: { id: string } }) {
  return <CareerJobDetail id={Number(params.id)} />;
}
