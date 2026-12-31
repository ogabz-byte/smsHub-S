import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const features = [
  ["Bulk campaigns", "Send one message to all your contacts, now or later."],
  ["Carrier queues", "MTN, Airtel, Glo and 9mobile messages each travel in their own queue."],
  ["Automatic retries", "A failed message is retried, then refunded if it still fails."],
  ["Delivery reports", "See the status and attempts for every number."],
  ["Wallet billing", "Top up with Paystack. Each SMS costs ₦5."],
  ["CSV contacts", "Upload a file. Invalid and duplicate numbers are left out."],
];

const howTo = [
  ["Create an account", "Sign up with your name, email and password."],
  ["Add contacts", "Upload a CSV with the columns name and phone."],
  ["Fund your wallet", "Top up from ₦100 using a Paystack test card."],
  ["Send a campaign", "Write up to 160 characters, then send or schedule it."],
];

const journey = [
  ["Queued", "Waiting in its network's queue"],
  ["Submitted", "Accepted by the simulated carrier"],
  ["Delivered", "Or retried, then marked failed or expired"],
];

export default function Landing() {
  const { session } = useAuth();
  const start = session ? "/dashboard" : "/register";

  return (
    <div className="min-h-screen scroll-smooth bg-white text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
          <span className="text-xl font-bold text-indigo-600">SMSHub</span>
          <nav className="flex items-center gap-4 text-sm">
            <a href="#how-to" className="text-slate-600">How it works</a>
            <Link to={session ? "/dashboard" : "/login"} className="rounded-lg bg-slate-900 px-4 py-2 text-white">
              {session ? "Dashboard" : "Log in"}
            </Link>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-b from-indigo-50 to-white px-4 py-24 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
          Bulk SMS you can follow, message by message
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
          Upload contacts, send a campaign and watch each message move from the queue to delivery.
        </p>
        <Link to={start} className="mt-8 inline-block rounded-xl bg-indigo-600 px-8 py-3 font-medium text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">
          Get started
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-lg">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      <section id="how-to" className="scroll-mt-20 bg-slate-50 px-4 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">How to use SMSHub</h2>
        <ol className="mx-auto grid max-w-5xl gap-4 md:grid-cols-4">
          {howTo.map(([title, text], i) => (
            <li key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h2 className="mb-8 text-3xl font-bold">What happens to a message</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {journey.map(([title, text]) => (
            <div key={title} className="rounded-2xl border-t-4 border-indigo-600 bg-slate-50 p-6">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t p-6 text-center text-sm text-slate-500">
        SMSHub is a portfolio demo. No real SMS is sent and payments run in test mode.
      </footer>
    </div>
  );
}