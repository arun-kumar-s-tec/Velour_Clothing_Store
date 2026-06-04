import { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore";

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const hydrate = useAuthStore((s) => s.hydrate);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    hydrate();
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-4 border-black border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No user logged in</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f4ef] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-semibold">My Profile</h1>

          <span className="text-sm px-3 py-1 bg-black text-white rounded-full">
            {user.role ?? "USER"}
          </span>
        </div>

        {/* INFO */}
        <div className="space-y-4">
          <Row label="Name" value={user.name} />
          <Row label="Email" value={user.email} />
          <Row label="Phone" value={user.phone ?? "Not added"} />
          <Row label="Address" value={user.address ?? "Not added"} />
        </div>

        {/* ACTIONS */}
        <div className="mt-8 flex gap-4">
          <button className="px-5 py-2 bg-black text-white rounded-lg">
            Edit Profile
          </button>

          <button
            onClick={logout}
            className="px-5 py-2 border border-red-500 text-red-500 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b pb-3">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}