import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2";

export default function Register() {
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.fullName } },
    });

    setLoading(false);
    if (error) return setMessage(error.message);
    if (!data.session) setMessage("Check your email to confirm your account.");
  };

  return (
    <div className="mx-auto mt-20 max-w-sm px-4">
      <h1 className="mb-6 text-2xl font-bold">Create account</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className={input} name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} required />
        <input className={input} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className={input} name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} minLength={6} required />
        <button disabled={loading} className="w-full rounded-lg bg-indigo-600 py-2 text-white disabled:opacity-50">
          {loading ? "Creating..." : "Sign up"}
        </button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
      <Link to="/login" className="mt-4 block text-sm text-indigo-600">Have an account? Log in</Link>
    </div>
  );
}