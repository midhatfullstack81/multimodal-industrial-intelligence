import { SystemStatus } from "@/features/overview/SystemStatus";

const pendingMetrics = [
  { label: "Monitored machines", note: "Needs the predictive maintenance module" },
  { label: "Machines needing attention", note: "Needs the predictive maintenance module" },
  { label: "Critical alerts", note: "Needs live monitoring" },
  { label: "Recent inspections", note: "Needs the image inspection module" },
];

export default function OverviewPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header>
        <h1 className="text-xl font-semibold">Overview</h1>
        <p className="text-sm text-slate-400">
          Early development build. The cards below stay empty until their modules exist,
          so no placeholder numbers are shown as real data.
        </p>
      </header>

      <SystemStatus />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pendingMetrics.map((metric) => (
          <div key={metric.label} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">{metric.label}</p>
            <p className="mt-2 text-lg font-semibold text-slate-400">No data yet</p>
            <p className="mt-1 text-xs text-slate-600">{metric.note}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
