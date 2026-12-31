import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setMessage(error ? error.message : "If that account exists, a reset link is on its way.");
  };

  return (
    <div className="mx-auto mt-20 max-w-sm px-4">
      <h1 className="mb-6 text-2xl font-bold">Reset password</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full rounded-lg border border-slate-300 px-3 py-2" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button className="w-full rounded-lg bg-indigo-600 py-2 text-white">Send link</button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
      <Link to="/login" className="mt-4 block text-sm text-indigo-600">Back to login</Link>
    </div>
  );
}