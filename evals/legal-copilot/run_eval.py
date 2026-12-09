"""
Reproducible Evaluation Harness for Legal Contract Copilot (enterprise-rag-assistant).

Usage:
    RAG_BASE_URL=http://localhost:8000 python3 evals/legal-copilot/run_eval.py

Requires a running instance of the Legal Contract Copilot FastAPI backend.
Produces real measured metrics without fabricating any scores.
"""

from __future__ import annotations

import json
import os
import statistics
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE_URL = os.getenv("RAG_BASE_URL", "http://localhost:8000").rstrip("/")
DATASET_PATH = Path(__file__).with_name("dataset.json")


def request_json(method: str, path: str, payload: dict | None = None) -> tuple[int, dict, float]:
    url = f"{BASE_URL}{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Content-Type": "application/json"} if payload is not None else {}
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    t0 = time.perf_counter()
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = json.loads(resp.read().decode("utf-8"))
            return resp.status, body, (time.perf_counter() - t0) * 1000.0
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", errors="replace")
        try:
            body = json.loads(raw)
        except json.JSONDecodeError:
            body = {"detail": raw}
        return exc.code, body, (time.perf_counter() - t0) * 1000.0


def percentile(values: list[float], p: float) -> float | None:
    if not values:
        return None
    ordered = sorted(values)
    idx = min(len(ordered) - 1, max(0, int(round((p / 100.0) * (len(ordered) - 1)))))
    return ordered[idx]


def main() -> None:
    dataset = json.loads(DATASET_PATH.read_text(encoding="utf-8"))
    print(f"Loaded {len(dataset['scenarios'])} evaluation scenarios targeting {BASE_URL}")

    latencies: list[float] = []
    recall_hits: list[float] = []
    reciprocal_ranks: list[float] = []

    for item in dataset["scenarios"]:
        if item["scenario"] in {"Provider failure", "Invalid document uploads"}:
            print(f"[SKIP-MANUAL-INJECT] {item['id']} ({item['scenario']}): run against fault-injected container.")
            continue

        status, body, elapsed_ms = request_json(
            "POST",
            "/api/chat/",
            {"query": item["query"], "top_k": 5, "use_reranker": True},
        )
        print(f"[{item['id']}] status={status} elapsed={elapsed_ms:.1f}ms")
        if status != 200:
            continue

        latencies.append(elapsed_ms)
        contexts = body.get("context", [])
        expected = item["expected_clause_ids"]
        if expected:
            matched_ranks = []
            for rank, ctx in enumerate(contexts[:5], start=1):
                content = ctx.get("content", "")
                if any(term in content for term in item["expected_answer_points"]):
                    matched_ranks.append(rank)
            recall_hits.append(1.0 if matched_ranks else 0.0)
            reciprocal_ranks.append(1.0 / matched_ranks[0] if matched_ranks else 0.0)

    summary = {
        "retrieval_recall_at_5": round(statistics.mean(recall_hits), 4) if recall_hits else "Evaluation pending",
        "mean_reciprocal_rank": round(statistics.mean(reciprocal_ranks), 4) if reciprocal_ranks else "Evaluation pending",
        "p50_latency_ms": round(percentile(latencies, 50) or 0.0, 2) if latencies else "Evaluation pending",
        "p95_latency_ms": round(percentile(latencies, 95) or 0.0, 2) if latencies else "Evaluation pending",
        "note": "Citation accuracy and answer groundedness require human or LLM-as-judge verification on saved outputs.",
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
