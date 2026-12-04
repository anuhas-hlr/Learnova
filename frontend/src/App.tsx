import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Sparkles, XCircle } from "lucide-react";
import { fetchHealth, type HealthResponse } from "./lib/api";

export function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    fetchHealth()
      .then((data) => {
        if (active) {
          setHealth(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to reach backend API"
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#0b0d17] text-slate-100 flex items-center justify-center p-6">
      <section className="w-full max-w-xl rounded-2xl border border-purple-500/20 bg-[#121629] p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 text-purple-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Learnova
            </h1>
            <p className="text-sm text-slate-400">
              Learn Smarter. Grow Further.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-6">
          Phase 1 environment setup is active. Frontend (React + TypeScript +
          Vite + Tailwind CSS) and Backend (FastAPI) connectivity check:
        </p>

        <div className="rounded-xl border border-slate-800 bg-[#0b0d17] p-4">
          {loading && (
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-purple-400" />
              <span>Checking FastAPI backend health...</span>
            </div>
          )}

          {!loading && health && (
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle2 className="h-4 w-4" />
                <span>Backend Connected ({health.status})</span>
              </div>
              <div className="text-slate-400">
                Service: <span className="text-slate-200">{health.app}</span> ·
                Version: <span className="text-slate-200">{health.version}</span>{" "}
                · Env:{" "}
                <span className="text-slate-200">{health.environment}</span>
              </div>
            </div>
          )}

          {!loading && error && (
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-rose-400 font-medium">
                <XCircle className="h-4 w-4" />
                <span>Backend Unreachable</span>
              </div>
              <p className="text-slate-400">
                {error}. Start the FastAPI server on port 8000 to verify the
                connection.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
