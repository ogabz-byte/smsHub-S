import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import { useState } from "react";

const naira = (kobo) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(kobo / 100);

export default function Wallet() {
  const { session } = useAuth();
  const [amount, setAmount] = useState(1000);

  const { data, isLoading, error } = useQuery({
    queryKey: ["wallet", session.user.id],
    queryFn: async () => {
      const [balance, history] = await Promise.all([
        supabase.rpc("wallet_balance"),
        supabase.from("wallet_transactions").select("*").order("created_at", { ascending: false }).limit(20),
      ]);
      if (balance.error || history.error) throw balance.error || history.error;
      return { balance: balance.data, rows: history.data };
    },
  });

  const topUp = async () => {
  const { data, error } = await supabase.functions.invoke("paystack-init", {
    body: { amount: Number(amount) },
  });
  if (error) return alert(error.message);
  window.location.href = data.url;
};

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error.message}</p>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Wallet</h1>
      <div className="rounded-xl bg-indigo-600 p-6 text-white">
        <p className="text-sm">Balance</p>
        <p className="text-3xl font-bold">{naira(data.balance)}</p>

        {/* <button onClick={topUp} className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white">
  Top up ₦1,0000
</button> */}

<form
  onSubmit={(e) => { e.preventDefault(); topUp(); }}
  className="mt-4 flex flex-wrap gap-2"
>
  <input
    type="number"
    min="100"
    max="1000000"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
    className="w-40 rounded-lg border border-slate-300 px-3 py-2"
    required
  />
  <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Top up</button>
</form>
      </div>

      <ul className="mt-6 divide-y text-sm">
        {data.rows.map((t) => (
          <li key={t.id} className="flex justify-between gap-4 py-3">
            <span>{t.description}</span>
            <span className={t.amount > 0 ? "text-green-600" : "text-red-600"}>{naira(t.amount)}</span>
          </li>
        ))}
      </ul>
      {!data.rows.length && <p className="mt-4 text-slate-500">No transactions yet.</p>}
    </div>
  );
}