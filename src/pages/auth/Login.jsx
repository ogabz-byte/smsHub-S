import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword(form);

    setLoading(false);
    if (error) return setMessage(error.message);
    navigate("/dashboard");
  };

  return (
    <div className="mx-auto mt-20 max-w-sm px-4">
      <h1 className="mb-6 text-2xl font-bold">Log in</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className={input} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className={input} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button disabled={loading} className="w-full rounded-lg bg-indigo-600 py-2 text-white disabled:opacity-50">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
      {message && <p className="mt-4 text-sm text-red-600">{message}</p>}
      <Link to="/register" className="mt-4 block text-sm text-indigo-600">No account? Sign up</Link>
      <Link to="/forgot-password" className="mt-4 block text-sm text-indigo-600">Forgot password?</Link>
    </div>
  );
}