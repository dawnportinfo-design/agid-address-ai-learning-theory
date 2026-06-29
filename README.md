# AGID Address AI Learning Theory

AGID Address AI Learning Theory defines a safe AI layer for address parsing,
normalization, translation, completion, validation, geocoding, delivery
optimization, and address-question answering.

Shared compatibility schemas and cross-layer vectors are maintained in
[`agid-interoperability-contracts`](https://github.com/dawnportinfo-design/agid-interoperability-contracts).

The goal is not to make an LLM the source of truth. The goal is to maximize
learning efficiency while preserving address identity, country-specific rules,
privacy boundaries, and AGID / AMT compatibility.

## Core Claim

Address AI should learn from structured address theory, not only from raw text.
The most efficient training loop combines:

- country and region repositories;
- Address Morphism Theory referent states;
- postal-zone generation theory;
- AddressGrid fallback cells;
- source reliability and license policy;
- synthetic and redacted examples;
- task-specific evaluation gates.

## Repository Relationship

```text
address-morphism-theory
  -> referents, ambiguity, lineage, safe resolution

agid-postal-code-generation-theory
  -> postal-equivalent zones and postal redesign signals

country / region repositories
  -> local administrative, language, postal, and source-policy data

AddressGrid
  -> grid fallback and spatial buckets

agid-address-ai-learning-theory
  -> parsing, normalization, translation, completion, validation, geocoding,
     delivery optimization, and LLM assistant models

zk-address-predicates
  -> proof-only sharing of address predicates
```

## AI Task Families

- Address Parsing
- Address Normalization
- Address Translation
- Address Completion
- Address Validation
- Geocoding and reverse geocoding
- Delivery optimization
- LLM question answering, summarization, and transformation

## Safety Rules

- Do not publish private address content.
- Do not train public models on personal delivery records.
- Do not treat LLM output as ground truth.
- Do not translate proper names by meaning when transliteration is required.
- Do not expose sensitive location material or proof-only secret material.
- Do not bypass AMT unresolved, ambiguous, or manual-review states.

## Quick Start

```bash
npm install
npm run verify
```

Verification is local-only and does not call external services.

## License

- Code and schemas: MIT.
- Papers and documentation: CC BY 4.0, see `LICENSE-PAPERS.md`.
