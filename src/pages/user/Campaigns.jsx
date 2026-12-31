import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { Link } from "react-router-dom";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2";
const empty = { name: "", body: "", sendAt: "" };

export default function Campaigns() {
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [later, setLater] = useState(false);

  const { data: campaigns, error } = useQuery({
    queryKey: ["campaigns", session.user.id],
    queryFn: async () => {
      
      const { data, error } = await supabase
        .from("campaigns")
        .select("*, messages(count)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },refetchInterval: 5000,
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!window.confirm("Send to all your contacts at ₦5 each?")) return;
    setSending(true);
    const { error } = await supabase.rpc("create_campaign", {
      p_name: form.name,
      p_body: form.body,
      // p_send_at: form.sendAt ? new Date(form.sendAt).toISOString() : null,
      p_send_at: later ? new Date(form.sendAt).toISOString() : null,
    });
    setSending(false);
    if (error) return setMessage(error.message);
    setForm(empty);
    setMessage("Campaign queued.");
    queryClient.invalidateQueries({ queryKey: ["campaigns"] });
    queryClient.invalidateQueries({ queryKey: ["wallet"] });
  };

  
  return (
    <div className="max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">Campaigns</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className={input} name="name" placeholder="Campaign name" value={form.name} onChange={handleChange} required />
        <textarea className={input} name="body" placeholder="Message" value={form.body} onChange={handleChange} maxLength={160} rows={4} required />
        <p className="text-sm text-slate-500">{form.body.length}/160</p>
        {/* <label className="block text-sm">
          Schedule (optional)
          <input className={input} type="datetime-local" name="sendAt" value={form.sendAt} onChange={handleChange} />
        </label> */}
        <div className="flex gap-2 text-sm">
  {["Send now", "Schedule"].map((label, i) => (
    <button key={label} type="button" onClick={() => setLater(i === 1)}
      className={`rounded-lg border px-4 py-2 ${later === (i === 1) ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-300"}`}>
      {label}
    </button>
  ))}
</div>
{later && (
  <input className={input} type="datetime-local" name="sendAt" value={form.sendAt} onChange={handleChange} required />
)}
        <button disabled={sending} className="rounded-lg bg-indigo-600 px-4 py-2 text-white disabled:opacity-50">
          {sending ? "Queuing..." : "Send campaign"}
        </button>
      </form>
      {message && <p className="mt-2 text-sm">{message}</p>}
      {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}

      <ul className="mt-6 divide-y">
        {campaigns?.map((c) => (
          <li key={c.id} className="py-3">
            <p className="font-semibold">{c.name}</p>
            <p className="text-sm text-slate-500">
              {c.delivered}/{c.total} delivered · {c.failed} failed · {new Date(c.send_at).toLocaleString()}
            </p>
            <Link to={`/campaigns/${c.id}`} className="font-semibold text-indigo-600">{c.name}</Link>
          </li>
        ))}
      </ul>
      
    </div>
  );
}