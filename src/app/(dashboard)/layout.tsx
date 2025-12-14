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
      {/* Sidebar - Desktop only */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-50 bg-card border-r">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        <Navbar />
        <main className="mobile-container mobile-padding pb-20 lg:pb-6 min-h-[calc(100vh-4rem)] bg-background">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
        <div className="hidden lg:block">
          <Footer />
        </div>
      </div>

      {/* Mobile Navigation - Mobile only */}
      <div className="lg:hidden">
        <MobileNav />
      </div>
    </div>
  );
}
