import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

const THead = ["Queue", "Per run", "Queued", "Submitted", "Delivered", "Failed", ""];

export default function Queues() {
  const queryClient = useQueryClient();

  const { data, error } = useQuery({
    queryKey: ["queues"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("queue_summary").order("carrier");
      if (error) throw error;
      return data;
    },
    refetchInterval: 5000,
  });

  const toggle = async (q) => {
    const { error } = await supabase.rpc("set_queue", { p_carrier: q.carrier, p_active: !q.active });
    if (error) return alert(error.message);
    queryClient.invalidateQueries({ queryKey: ["queues"] });
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Queues</h1>
      {error && <p className="text-red-600">{error.message}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">{THead.map((h) => <th key={h} className="p-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {data?.map((q) => (
              <tr key={q.carrier} className="border-b">
                <td className="p-2 font-semibold uppercase">{q.carrier}</td>
                <td className="p-2">{q.per_run}</td>
                <td className="p-2">{q.queued}</td>
                <td className="p-2">{q.submitted}</td>
                <td className="p-2">{q.delivered}</td>
                <td className="p-2">{q.failed}</td>
                <td className="p-2">
                  <button onClick={() => toggle(q)} className={q.active ? "text-red-600" : "text-green-600"}>
                    {q.active ? "Pause" : "Resume"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}