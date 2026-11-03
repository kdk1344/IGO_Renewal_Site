import Performance from "@/components/front/pages/Performance";

export default function Page({ searchParams }: { searchParams?: { category?: "SI" | "SM" | "SOLUTION" } }) {
  return <Performance searchParams={searchParams} />;
}
