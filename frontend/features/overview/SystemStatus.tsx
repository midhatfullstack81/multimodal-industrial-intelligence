"use client";

import { useEffect, useState } from "react";

import { getHealth } from "@/services/api";
import type { HealthResponse } from "@/types/health";

type State =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; health: HealthResponse };

function Row({ label, value, ok }: { label: string; value: string; ok: boolean | null }) {
  const dot = ok === null ? "bg-slate-500" : ok ? "bg-emerald-400" : "bg-red-500";
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {value}
      </span>
    </div>
  );
}

export function SystemStatus() {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const health = await getHealth(controller.signal);
        setState({ kind: "ready", health });
      } catch (error) {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : "Unknown error";
        setState({ kind: "error", message });
      }
    }

    load();
    const timer = setInterval(load, 10000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);

  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
      <h2 className="text-sm font-semibold">System status</h2>
      <div className="mt-2 divide-y divide-slate-800">
        {state.kind === "loading" && <Row label="Backend API" value="Checking..." ok={null} />}
        {state.kind === "error" && (
          <>
            <Row label="Backend API" value="Offline" ok={false} />
            <p className="py-2 text-xs text-slate-500">{state.message}</p>
          </>
        )}
        {state.kind === "ready" && (
          <>
            <Row label="Backend API" value={state.health.status === "ok" ? "Online" : "Degraded"} ok={state.health.status === "ok"} />
            <Row
              label="Database"
              value={state.health.database}
              ok={state.health.database === "up" ? true : state.health.database === "down" ? false : null}
            />
            <Row label="Environment" value={state.health.environment} ok={null} />
            <Row label="API version" value={state.health.version} ok={null} />
          </>
        )}
      </div>
    </section>
  );
}
