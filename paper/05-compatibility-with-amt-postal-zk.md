# 5. Compatibility with AMT, Postal Theory, and ZK

Address AI is not the authority layer.

```text
AI candidate generation
  -> AMT resolution and abstention
  -> postal-zone or AddressGrid compatibility
  -> optional ZK predicate
```

## AMT Boundary

If AMT returns unresolved, ambiguous, rejected, or manual-review states, the AI
layer must not silently upgrade the result to verified.

## Postal Boundary

Postal-code generation models may provide postal-equivalent areas and validation
signals. AI may use them as features, but must preserve lifecycle and source
policy.

## ZK Boundary

AI may help decide which proof request is appropriate. It must not generate or
store proof-only secret material. ZK public signals must remain policy-scoped
and safe.
