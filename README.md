# FNITES Engineering Case Study

> [!IMPORTANT]
> **DEMO REPOSITORY:** This case study uses synthetic content and newly written
> demonstration logic. It may contain limitations, errors, or features that are
> not 100% functional. The commercial repositories remain private. For a
> legitimate access request, contact
> [xavidsilva@gmail.com](mailto:xavidsilva@gmail.com).

An interactive, dependency-free demonstration of an ingestion, scoring,
moderation and observability pipeline for a creator-discovery platform.

## Run

```bash
npm test
python -m http.server 8080
```

Open `http://localhost:8080`. All creators, entries, signals and metrics are
fictional. No platform APIs or private collectors are used.

## Demonstrated concepts

- deterministic multi-signal scoring;
- explicit trust and moderation boundaries;
- ownership separated from verification and monetisation eligibility;
- pipeline health and reason-code observability;
- mobile-first interactive UI and tested domain logic.

MIT licensed. See [DEMO_NOTICE.md](DEMO_NOTICE.md).
