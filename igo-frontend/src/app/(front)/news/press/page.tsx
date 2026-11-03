import NewsPress from "@/components/front/pages/NewsPress";

export default function Page({ searchParams }: { searchParams?: { page?: string; keyword?: string } }) {
  return <NewsPress searchParams={searchParams} />;
}
