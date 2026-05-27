"use client";

import { useEffect, useState } from "react";

import { narrate } from "@/src/lib/narrator";

export default function Narrator() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    if (!auto) return;

    const id = setInterval(run, 60000);

    return () => clearInterval(id);
  }, [auto]);

  async function run() {
    setLoading(true);
    setError(null);

    try {
      const result = await narrate();
      setText(result.text);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate chronicle"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="border p-8 mt-10">
      <h2>📖 Narrator</h2>

      <label className="block mt-3 mb-3">
        <input
          type="checkbox"
          checked={auto}
          onChange={(e) => setAuto(e.target.checked)}
          className="mr-2"
        />
        Auto-generate every 60s
      </label>

      <button
        type="button"
        className="border px-4 disabled:opacity-50"
        onClick={run}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Chronicle"}
      </button>

      <button
        type="button"
        className="border ml-3 px-4"
        onClick={() => setAuto(!auto)}
      >
        {auto ? "Auto ON" : "Auto OFF"}
      </button>

      {error && (
        <p className="text-red-600 text-sm mt-4" role="alert">
          {error}
        </p>
      )}

      <div className="mt-6 whitespace-pre-wrap">{text}</div>
    </div>
  );
}
