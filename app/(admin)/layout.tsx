import Sidebar from "@/components/Sidebar";
import AuthGate from "@/components/AuthGate";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <div className="h-screen p-3 lg:p-4">
        <div className="flex bg-white rounded-3xl shadow-card overflow-hidden h-[calc(100vh-1.5rem)] lg:h-[calc(100vh-2rem)]">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 bg-[#f6f7fb] overflow-y-auto">
            <main className="flex-1 p-4 lg:p-6">{children}</main>
          </div>
        </div>
      </div>
    </AuthGate>
  );
}
