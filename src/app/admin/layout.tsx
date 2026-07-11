import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  // In a real app, you would verify auth session here via Supabase SSR
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4">
        <div className="container mx-auto font-bold text-xl text-blue-900">
          FlyingLegend Admin
        </div>
      </nav>
      <main className="container mx-auto p-4 py-8">
        {children}
      </main>
    </div>
  );
}
