"use client";

import { useState } from "react";
import Header from "./Header";
import MobileDrawer from "./MobileDrawer";
import Footer from "./Footer";

export default function FrontShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="bg-gray-50 text-gray-800 flex flex-col min-h-screen">
      <Header onOpenMobileMenu={() => setDrawerOpen(true)} />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
