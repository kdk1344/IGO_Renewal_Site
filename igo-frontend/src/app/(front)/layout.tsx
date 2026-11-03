import FrontShell from "@/components/front/layout/FrontShell";

export default function FrontLayout({ children }: { children: React.ReactNode }) {
  return <FrontShell>{children}</FrontShell>;
}
