import SupportFaq from "@/components/front/pages/SupportFaq";

export default function Page({ searchParams }: { searchParams?: { page?: string; keyword?: string, category?: string } }) {
  return <SupportFaq searchParams={searchParams}/>;
}