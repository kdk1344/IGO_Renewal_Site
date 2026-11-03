import NewsResources from "@/components/front/pages/NewsResources";

export default function Page({ searchParams }: { searchParams?: { page?: string; keyword?: string } }) {
  return <NewsResources searchParams={searchParams} />;
}
