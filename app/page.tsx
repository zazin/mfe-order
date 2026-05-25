import Link from "next/link";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function Home() {
  const requestHeaders = await headers();
  console.info(
    JSON.stringify({
      level: "info",
      app: "mfe-order",
      event: "page.render",
      pathname: requestHeaders.get("x-forwarded-uri") ?? "/order",
      timestamp: new Date().toISOString(),
    }),
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-10 lg:px-10">
        <header className="rounded-3xl border border-cyan-400/20 bg-linear-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-8 shadow-2xl shadow-cyan-950/40">
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-200">Order command center</p>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-semibold text-white">Order Command Center</h1>
              <p className="mt-3 max-w-2xl text-base text-slate-300">Track order health, fulfillment, and shipment timing in one route.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/"
                className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 font-medium text-cyan-100 transition hover:bg-cyan-300/20"
              >
                Back to shell
              </Link>
              <a
                href="https://github.com/zazin/mfe-order"
                className="rounded-full border border-slate-700 px-4 py-2 font-medium text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-100"
                target="_blank"
                rel="noreferrer"
              >
                Repository
              </a>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/10 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/80">Orders today</p>
            <p className="mt-3 text-2xl font-semibold text-white">18</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/10 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/80">Pending fulfillment</p>
            <p className="mt-3 text-2xl font-semibold text-white">4</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/10 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/80">On-time shipment</p>
            <p className="mt-3 text-2xl font-semibold text-white">96.4%</p>
          </article>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="grid gap-6">
          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Fulfillment queue</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">ORD-1042 · Packed</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">ORD-1045 · Awaiting courier pickup</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">ORD-1048 · Payment confirmed</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">ORD-1050 · Manual review complete</li>
            </ul>
          </section>
          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Shipment analytics</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">Average pack time: 12 min</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">Average dispatch time: 31 min</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">Top lane: Jakarta → Bandung</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">Carrier mix: JNE / SiCepat / Ninja</li>
            </ul>
          </section>
          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Customer service notes</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">2 escalations resolved</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">1 address correction pending</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">Refund risk: low</li>
              <li className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">Delivery apology credits: 3 issued</li>
            </ul>
          </section>
          </div>

          <aside className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Live activity feed</h2>
            <p className="mt-2 text-sm text-slate-400">
              All entries are hardcoded demo data rendered server-side from the Worker.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <span className="font-medium text-white">ORD-1045</span>
                <span className="text-slate-400">Courier ETA updated to 14:40 WIB</span>
              </li>
              <li className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <span className="font-medium text-white">ORD-1048</span>
                <span className="text-slate-400">Fraud review cleared</span>
              </li>
              <li className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3">
                <span className="font-medium text-white">ORD-1050</span>
                <span className="text-slate-400">Warehouse handoff generated</span>
              </li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
