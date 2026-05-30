"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { User, Mail, Shield, ChevronLeft } from "lucide-react";

export default function ProfilePage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link href="/dashboard" className="text-gray-500 hover:text-gray-700">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <span className="text-lg font-bold text-gray-900">Profile</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        {/* User info card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
              {(user?.name || user?.email || "?").charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {user?.name || "Unnamed User"}
              </h2>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="mt-6 space-y-4">
          <DetailRow icon={<Mail className="h-5 w-5 text-gray-400" />} label="Email" value={user?.email || "—"} />
          <DetailRow icon={<User className="h-5 w-5 text-gray-400" />} label="Name" value={user?.name || "—"} />
          <DetailRow icon={<Shield className="h-5 w-5 text-gray-400" />} label="Plan" value={(user?.plan || "free").charAt(0).toUpperCase() + (user?.plan || "free").slice(1)} />
        </div>

        {/* TODO: password change form */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900">Change Password</h3>
          <p className="mt-1 text-sm text-gray-500">Password change functionality coming soon.</p>
        </div>
      </main>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50">{icon}</div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}