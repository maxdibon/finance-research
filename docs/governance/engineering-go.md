---
id: engineering-go
name: Engineering in Go — how our own services are written, built and tested
kind: policy
status: agreed
released: unreleased
owner: Chief Technology and Innovation Officer
classification: Internal
review_ids: [FS-1207, FS-1250]
last_reviewed: 2026-12-01
---

# Engineering in Go

Our own services are written in Go (FS-1250, the owner's word, 26
November 2026), beginning with the lending service. This page is the
[engineering standard](engineering-standard.md)'s for Go: each rule names
what enforces it, in the standard's four kinds. **Agreed by the owner
on 1 December 2026** (FS-1250); like the standard, it governs the build
session's work until the team is included.

**Why Go:** it is small and plain, so the team, who know Java and Python,
read it within days; it is the language of what the platform already
runs (Kubernetes, Flux, OpenTofu, CloudNativePG, Keycloak's operator,
Cilium); and it builds one static binary per service, a small image that
starts fast and carries almost nothing to patch. Considered: Rust, safer
by its compiler and leaner, but slow to write well and unknown to the
team; Node.js, which would have run the contracts as they are; Java and
Python, the team's strongest.

## 1 · Writing it

| # | Rule | Enforced by | Kind |
|---|---|---|---|
| G1 | **One module per service,** `services/<service>/go.mod`; its binaries under `cmd/`, everything else under `internal/`, so nothing is imported from outside by accident | Review; the service skeleton (G20) makes it so | Review |
| G2 | **The toolchain pinned:** `go 1.27.0` and its exact `toolchain` line in `go.mod` (`go1.27.4` on 1 December 2026; 1.25 was out of support by the time the first module was written, so the pin moved to the latest, FS-1250); `GOTOOLCHAIN=local` in the pipeline, so no other is fetched; `go.sum` committed and verified | The pipeline: `go mod verify`, and a check that the pipeline's Go is the module's | Enforced |
| G3 | **Formatted and linted:** `gofmt`, `go vet`, and golangci-lint at a pinned release with staticcheck, errcheck, gosec, errorlint, bodyclose, noctx, sqlclosecheck, contextcheck, forbidigo and depguard | The pipeline | Enforced |
| G4 | **No direct clock** (the standard's rule 10): `time.Now` and `time.Since` are refused outside the one clock the service is given; a test freezes it | forbidigo, in G3 | Enforced |
| G5 | **Money in integer cents,** a type of our own with its currency; never `float64` for an amount; a rate as an exact decimal | forbidigo refuses `float64` in the money packages; review elsewhere | Enforced in the money packages |
| G6 | **Errors are values:** wrapped with `%w`, tested with `errors.Is` and `errors.As`; a refusal carries its reason, as the specifications' commands do; no panic on a request's path | errorlint, in G3; review | Enforced in part |
| G7 | **Context first and a deadline on every call out:** each function that waits takes a `context.Context`; never Go's default HTTP client, which has no timeout; every goroutine has an owner and a way to stop | noctx and contextcheck, in G3; forbidigo refuses `http.DefaultClient`; review for goroutines | Enforced in part |
| G8 | **The standard library first:** `net/http` for serving, `log/slog` for logs as JSON. Beyond it, only what the technology register lists: pgx for PostgreSQL, sqlc for typed queries generated from SQL, goose for migrations, go-oidc to check tokens. A module not listed is refused | depguard, in G3, from the register's list; the standard's rule 5 | Enforced |
| G9 | **Personal data cannot reach a log:** an ID or phone number is a `Masked` value, whose `String` and `LogValue` show only the mask | A test per service that logs every type it holds and finds none unmasked | Tracked: the test comes with the skeleton (G20) |
| G10 | **Configuration from the environment,** checked at start, the service refusing to start on a bad value; secrets from mounted files until OpenBao, never from the environment | Review; the skeleton | Review |
| G11 | **Generated code is committed and checked:** sqlc's and the HTTP layer's output, made again in the pipeline, which fails on any difference | The pipeline | Enforced |

## 2 · Building it securely

| # | Rule | Enforced by | Kind |
|---|---|---|---|
| G12 | **Every command checks the person's token and role on the server:** issuer, audience, signature against the realm's keys, expiry, then the role the command needs; never only a hidden button | Each command's tests include a refused role and a token for another audience | Enforced by the tests |
| G13 | **SQL is parameterised only,** through sqlc; no query built from strings | gosec, in G3; sqlc | Enforced |
| G14 | **Known vulnerabilities in code we call stop the build** | govulncheck, in the pipeline | Enforced |
| G15 | **A static binary on a minimal image:** `CGO_ENABLED=0 -trimpath`, on a distroless non-root base pinned by digest; no shell in the image | The Dockerfile from the skeleton; the pin check | Enforced for the pin; review for the rest |
| G16 | **The image is scanned, listed and signed:** Trivy, an SBOM by syft, a signature by cosign with the pipeline's own identity, so no signing key is held | The image's workflow | Tracked: before the first image leaves the trial |
| G17 | **It runs with least privilege:** non-root, a read-only root file system, every Linux capability dropped, seccomp's default profile, limits set, network policy default deny | The manifests from the skeleton; Kyverno once admitted (SE-06) | Review until Kyverno |

## 3 · Testing it

| # | Rule | Enforced by | Kind |
|---|---|---|---|
| G18 | **Tests are tables, race-checked and shuffled,** each case named with what it proves, `[approval-engine A3][MF-07] …` (testing §2); `go test -race -shuffle=on` | The pipeline runs them so | Enforced |
| G19 | **A contract's worked examples are its tests:** the Go code that implements a contract must give exactly the answer each example says, read from the contract's own file, never copied | A test per contract, in the pipeline | Enforced |
| G20 | **A new service starts from the skeleton** (`tools/new-service` in finance-code): its layout, clock, logging, masked type, health checks, Dockerfile, manifests and pipeline jobs | Review, until the check that a service has every part | Tracked |
| G21 | **Integration against the real thing:** PostgreSQL, Keycloak and Fineract at our pinned versions, started by testcontainers-go in the test; HTTP handlers through `httptest` | The pipeline | Enforced from the first integration test |
| G22 | **Fuzzed where it parses or computes money** (`go test -fuzz`), a short run on every change, a long one nightly | The pipeline; the nightly run | Tracked: the nightly run after go-live |
| G23 | **The results feed the coverage matrix** (testing §2), as a JUnit report by gotestsum; coverage may not fall (the standard's ratchet) | The pipeline | Tracked: the matrix script |
| G24 | **The money rules' tests are shown to catch a changed rule:** a mutation tool changes the code and the tests must fail | A nightly run | Tracked: after go-live |

## 4 · Before the go-live, and after

**Before 11 December:** G1 to G8, G10, G11, G12 to G15, G18, G19 and G21
in the pipeline; G9 and G20 with the skeleton. **After it:** G16's
signing and listing, G17 under Kyverno, G22's nightly run, G23's matrix,
G24.
