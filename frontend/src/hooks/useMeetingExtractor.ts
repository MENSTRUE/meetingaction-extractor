import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { ExtractResponse, HealthResponse, MetricsSummary } from "../types/api";

export function useMeetingExtractor() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [metrics, setMetrics] = useState<MetricsSummary | null>(null);
  const [result, setResult] = useState<ExtractResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([api.health(), api.metrics()])
      .then(([h, m]) => {
        setHealth(h);
        setMetrics(m);
      })
      .catch(() => setHealth(null));
  }, []);

  const runExtract = async (transcript: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.extract(transcript);
      setResult(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to extract meeting actions");
    } finally {
      setLoading(false);
    }
  };

  return { health, metrics, result, loading, error, runExtract };
}
