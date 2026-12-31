import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function ResetPassword() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return setMessage(error.message);
    navigate("/dashboard");
  };

  if (session === undefined) return <p className="p-6">Loading...</p>;
  if (!session)
    return (
      <p className="p-6">
        Link invalid or expired. <Link to="/forgot-password" className="text-indigo-600">Request a new one</Link>
      </p>
    );

  return (
    <div className="mx-auto mt-20 max-w-sm px-4">
      <h1 className="mb-6 text-2xl font-bold">New password</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full rounded-lg border border-slate-300 px-3 py-2" type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required />
        <button className="w-full rounded-lg bg-indigo-600 py-2 text-white">Save</button>
      </form>
      {message && <p className="mt-4 text-sm text-red-600">{message}</p>}
    </div>
  );
}