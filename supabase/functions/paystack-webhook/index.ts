import { createHmac } from "node:crypto";
import { withSupabase } from "npm:@supabase/server@1";

export default {
  fetch: withSupabase({ auth: "none" }, async (req, ctx) => {
    const body = await req.text();
    const hash = createHmac("sha512", Deno.env.get("PAYSTACK_SECRET_KEY")).update(body).digest("hex");
    if (hash !== req.headers.get("x-paystack-signature"))
      return new Response("Invalid signature", { status: 401 });

    const { event, data } = JSON.parse(body);
    const userId = data.metadata?.user_id;
    if (event !== "charge.success" || data.currency !== "NGN" || !userId)
      return new Response("Ignored");

    const { error } = await ctx.supabaseAdmin.from("wallet_transactions").insert({
      user_id: userId,
      amount: data.amount,
      description: "Wallet top-up",
      reference: data.reference,
    });
    // 23505 = already credited
    if (error && error.code !== "23505") return new Response(error.message, { status: 500 });

    return new Response("OK");
  }),
};