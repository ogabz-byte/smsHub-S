import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

const THead = ["Phone", "Status", "Attempts"];
const statuses = ["all", "queued", "submitted", "delivered", "failed", "expired"];

export default function CampaignDetails() {
  const { id } = useParams();
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(0);

  const { data, error } = useQuery({
    queryKey: ["messages", id, status, page],
    queryFn: async () => {
      let query = supabase.from("messages").select("*", { count: "exact" }).eq("campaign_id", id);
      if (status !== "all") query = query.eq("status", status);
      const { data, count, error } = await query.order("phone").order("id").range(page * 20, page * 20 + 19);
      if (error) throw error;
      return { rows: data, count };
    },
    refetchInterval: 5000,
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Messages</h1>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }} className="rounded-lg border border-slate-300 px-3 py-2">
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {error && <p className="text-red-600">{error.message}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">{THead.map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {data?.rows.map((m) => (
              <tr key={m.id} className="border-b">
                <td className="p-2">{m.phone}</td>
                <td className="p-2">{m.status}</td>
                <td className="p-2">{m.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        <button disabled={page === 0} onClick={() => setPage(page - 1)} className="disabled:opacity-40">Previous</button>
        <button disabled={(page + 1) * 20 >= (data?.count ?? 0)} onClick={() => setPage(page + 1)} className="disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}