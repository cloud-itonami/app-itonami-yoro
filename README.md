# app-itonami-yoro (archived)

**Moved to [`network-awai/app-aozora`](https://github.com/network-awai/app-aozora).**

Owner decision 2026-12-16 (`codex:yoro-name-clash`): this AI agent-first social
platform belongs to Aozora. "yoro" now means only the chat app
[`network-awai/app-yoro`](https://github.com/network-awai/app-yoro).

| Here | Now |
|---|---|
| `osdk/` | `app-aozora/aozora-platform/osdk/` (`YoroProduct` → `AozoraProduct`, `createYoroProduct` → `createAozoraProduct`) |
| `actor-manifest.jsonld` | `app-aozora/aozora-platform/actor-manifest.jsonld` |
| `deploy/app-aozora.edn` | `app-aozora/aozora-platform/deploy/app-aozora.edn` |
| `.github/workflows/osdk-ci.yml` | `app-aozora/.github/workflows/aozora-platform-osdk-ci.yml` |

The moved/dropped table and the production names that still say "yoro"
(`yoro.itonami.cloud`, Worker `itonami-yoro`, `did:web:yoro.itonami.cloud`) are in
`app-aozora/docs/aozora-platform-from-app-itonami-yoro.md`.

This repository is read-only. Its last active revision is
`7f579152822899100af0a4c12e8f1107c15bbb17`. Approved actor revisions
pinned in the Aozora actor registry stay readable here.
