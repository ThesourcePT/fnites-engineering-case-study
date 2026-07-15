# Architecture

The demonstration separates collection, normalisation, scoring and moderation.
Collectors produce untrusted observations. A deterministic scorer emits a
score plus reason codes; thresholds create moderation work but never grant
trust, ownership or monetisation eligibility.

```text
Synthetic sources -> Normaliser -> Scoring + reason codes -> Discovery view
                                      |
                                      +-> Human moderation queue
```

Ownership, verification and eligibility are independent lifecycle dimensions.
The private product implementation, integrations and scoring model are not
included.
