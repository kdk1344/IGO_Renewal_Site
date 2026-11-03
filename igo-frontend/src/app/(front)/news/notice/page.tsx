import NewsNotice from "@/components/front/pages/NewsNotice";

export default function Page({ searchParams }: { searchParams?: { page?: string; keyword?: string } }) {
  return <NewsNotice searchParams={searchParams} />;
}
