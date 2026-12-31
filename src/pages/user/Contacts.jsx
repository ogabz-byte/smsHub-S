import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Papa from "papaparse";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

const PAGE_SIZE = 20;

// Nigerian numbers only, saved as 234XXXXXXXXXX
const toPhone = (value = "") => {
  const local = value.replace(/\D/g, "").replace(/^(234|0)/, "");
  return /^[789]\d{9}$/.test(local) ? `234${local}` : null;
};

export default function Contacts() {
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const [message, setMessage] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["contacts", session.user.id, page],
    queryFn: async () => {
      const { data, count, error } = await supabase
        .from("contacts")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .order("id")
        .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);
      if (error) throw error;
      return { rows: data, count };
    },
  });

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = "";

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase(),
      complete: async ({ data }) => {
        const rows = data
          .map((r) => ({ name: r.name?.trim(), phone: toPhone(r.phone) }))
          .filter((r) => r.phone);
        if (!rows.length) return setMessage("No valid numbers. Columns should be: name, phone");

        const { error } = await supabase
          .from("contacts")
          .upsert(rows, { onConflict: "user_id,phone", ignoreDuplicates: true });
        if (error) return setMessage(error.message);

        setMessage(`Processed ${rows.length} numbers, skipped ${data.length - rows.length} invalid. Duplicates are ignored.`);
        setPage(0);
        queryClient.invalidateQueries({ queryKey: ["contacts"] });
      },
    });
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Contacts</h1>
      <input type="file" accept=".csv" onChange={handleUpload} className="block w-full text-sm cursor-pointer text-blue-700" />
      {message && <p className="mt-2 text-sm">{message}</p>}
      {error && <p className="mt-2 text-sm text-red-600">{error.message}</p>}

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b"><th className="p-2">Name</th><th className="p-2">Phone</th></tr>
          </thead>
          <tbody>
            {data?.rows.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="p-2">{c.name}</td>
                <td className="p-2">{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isLoading && <p className="mt-2">Loading...</p>}
      {data?.count === 0 && <p className="mt-2 text-slate-500">No contacts yet. Upload a CSV.</p>}

      <div className="mt-4 flex gap-4 text-sm">
        <button disabled={page === 0} onClick={() => setPage(page - 1)} className="disabled:opacity-40">Previous</button>
        <button disabled={(page + 1) * PAGE_SIZE >= (data?.count ?? 0)} onClick={() => setPage(page + 1)} className="disabled:opacity-40">Next</button>
      </div>
    </div>
  );
}