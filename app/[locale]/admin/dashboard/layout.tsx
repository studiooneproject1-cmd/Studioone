import type { Metadata } from "next";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { NOINDEX_METADATA } from "@/lib/constants/metadata";

export const dynamic = "force-dynamic";
export const metadata: Metadata = NOINDEX_METADATA;

export default async function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="bg-slate-50/60 min-h-screen flex flex-col flex-1 min-w-0 w-full overflow-x-hidden text-gray-900">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white/95 px-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-lg cursor-pointer transition" />
            <div className="h-5 w-px bg-gray-200" />
            <span className="text-sm font-medium text-gray-500">Dashboard</span>
          </div>
        </header>
        <div className="flex-1 p-6 md:p-8 w-full max-w-7xl mx-auto text-gray-900">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
