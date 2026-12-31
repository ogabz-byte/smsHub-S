import { withSupabase } from "npm:@supabase/server@1";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    const { amount } = await req.json(); // naira
    if (!Number.isInteger(amount) || amount < 100 || amount > 1000000)
      return Response.json({ error: "Invalid amount" }, { status: 400 });

    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${Deno.env.get("PAYSTACK_SECRET_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: ctx.userClaims.email,
        amount: amount * 100,
        callback_url: `${Deno.env.get("APP_URL")}/wallet`,
        metadata: { user_id: ctx.userClaims.id },
      }),
    });
    const json = await res.json();
    if (!json.status) return Response.json({ error: json.message }, { status: 400 });

    return Response.json({ url: json.data.authorization_url });
  }),
};