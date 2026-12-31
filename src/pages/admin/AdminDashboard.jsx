import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

const THead = ["Name", "Email", "Role", "Balance", "Messages"];
const statuses = ["queued", "submitted", "delivered", "failed", "expired"];
const naira = (kobo) => `₦${(kobo / 100).toLocaleString()}`;

export default function AdminDashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_overview");
      if (error) throw error;
      return data;
    },
    refetchInterval: 5000,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error.message}</p>;

  const cards = [
    ["Users", data.users.length],
    ["Revenue", naira(data.revenue)],
    ...statuses.map((s) => [s, data.queue[s] ?? 0]),
  ];

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Admin</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm capitalize text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-2 mt-8 font-semibold">Users</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">{THead.map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {data.users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2">{u.full_name}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.role}</td>
                <td className="p-2">{naira(u.balance)}</td>
                <td className="p-2">{u.messages}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}