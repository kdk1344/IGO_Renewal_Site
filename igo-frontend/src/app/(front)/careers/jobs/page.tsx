import CareerJobs from "@/components/front/pages/CareerJobs";

export default function Page({ searchParams }: { searchParams?: { page?: string; keyword?: string } }) {
  return <CareerJobs searchParams={searchParams} />;
}