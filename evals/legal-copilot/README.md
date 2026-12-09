# Legal Contract Copilot — Evaluation Framework

This directory defines a reproducible evaluation dataset (`dataset.json`) and runner (`run_eval.py`) for benchmarking the Legal Contract Copilot (`chandratej0510/enterprise-rag-assistant`) backend.

## Why It Lives Here
The `enterprise-rag-assistant` repository currently contains no automated evaluation dataset or benchmark script. This framework supplies synthetic legal contracts and manually authored ground-truth questions covering all eight core reliability scenarios without fabricating results.

## Scenarios Covered
1. Exact clause retrieval
2. Semantic paraphrasing
3. Cross-document comparison
4. Ambiguous questions
5. Missing information
6. Unsupported claims
7. Provider failure
8. Invalid document uploads

## Target Model Configuration Under Test
- **Chunking**: `RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)`
- **Dense Index**: `FAISS IndexFlatL2` (`text-embedding-3-small` 1536-d or local `all-MiniLM-L6-v2` 384-d)
- **Lexical Index**: `BM25Okapi` (`rank_bm25`)
- **Fusion**: Reciprocal Rank Fusion (`k=60`)
- **Reranker**: `CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")` or `gpt-4o-mini` with `fallback_rerank`
- **Generation**: `gpt-4o-mini` (`temperature=0.1`)
