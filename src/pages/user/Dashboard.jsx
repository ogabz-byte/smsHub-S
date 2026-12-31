import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { session, profile } = useAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard", session.user.id],
    queryFn: async () => {
      const [balance, stats] = await Promise.all([
        supabase.rpc("wallet_balance"),
        supabase.from("campaign_stats").select("*").order("created_at", { ascending: false }),
      ]);
      if (balance.error || stats.error) throw balance.error || stats.error;
      return { balance: balance.data, campaigns: stats.data };
    },
    refetchInterval: 5000,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error.message}</p>;

  const sum = (key) => data.campaigns.reduce((total, c) => total + c[key], 0);
  const cards = [
    ["Balance", `₦${(data.balance / 100).toLocaleString()}`],
    ["Messages", sum("total")],
    ["Delivered", sum("delivered")],
    ["Failed", sum("failed")],
  ];

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Welcome, {profile?.full_name}</h1>

      {data.campaigns.length === 0 && (
  <div className="mb-6 rounded-xl bg-indigo-50 p-4">
    <p className="font-semibold">Get started</p>
    <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
      <li><Link to="/contacts" className="text-indigo-600">Upload your contacts</Link></li>
      <li><Link to="/wallet" className="text-indigo-600">Fund your wallet</Link></li>
      <li><Link to="/campaigns" className="text-indigo-600">Send your first campaign</Link></li>
    </ol>
  </div>
)}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-2 mt-8 font-semibold">Recent campaigns</h2>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.campaigns.slice(0, 7).reverse()}>
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="delivered" fill="#16a34a" />
            <Bar dataKey="failed" fill="#dc2626" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}