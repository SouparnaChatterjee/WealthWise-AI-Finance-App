import { Sidebar } from '@/components/layout/sidebar';
import { Navbar } from '@/components/layout/navbar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Footer } from '@/components/layout/footer';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        <Navbar />
        <main className="p-4 md:p-6 pb-20 md:pb-6 min-h-[calc(100vh-4rem)] bg-background">
          {children}
        </main>
        <Footer />
      </div>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  );
}
