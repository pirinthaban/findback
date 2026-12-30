# FindBack V2 foundation
Isolated scaffold only; existing Flutter/Firebase application remains unchanged.
Do not deploy or migrate old data. Create a new D1 database and private R2 bucket only after confirming free-tier and billing settings. Copy wrangler.example.toml to wrangler.toml and insert the new D1 ID. Apply migrations locally first. Never enable public R2 access.
The Worker currently exposes health and session/RBAC checks only. Session issuance, identity verification, rate limits, media authorization, Flutter API adapters, SQLite and CI remain required before release. No credentials or production IDs are included.
