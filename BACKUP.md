# tempo-editorial backup

Taken from the current Vercel production deployment (`dpl_AJmGEqJeva9MPJ7essU4RZcztxdH`). 17 of 18 source files were SHA-1 verified against the deployment file uids. All 14 files under `src/public/` (including the #demo-video walkthrough) are byte-identical to https://tempo-editorial.vercel.app/. `src/api/contact.js` was recovered from the Vercel Source tab on 2026-12-01 and verified by SHA-1. `src/package-lock.json` could not be retrieved in full because the Vercel connector's `get_deployment_file_contents` response is truncated; its path and uid are listed below so it can be re-downloaded later.

## Vercel

- Team: teetrance-5990's projects (`teetrance-5990`, `team_PGzrHsIJYPv7tIcdetX7sv1v`)
- Project: `tempo-editorial` (`prj_zdeiJOvvhMUP1gqJWW1AQ8F27Wvz`)
- Framework: none. `vercel.json` sets `outputDirectory` to `public`. There is no frontend build; `package.json` has no build script. Vercel installs npm dependencies (`@vercel/blob@2.9.0`) and compiles the serverless function at `src/api/contact.js` (the contact form posts to `/api/contact`).
- Node.js: 26.x
- Git: not linked (deployed via CLI/API file upload, not a Git repo). Deployment `meta` is empty and `get_project` has no Git connection.
- If this repo is later connected to the existing Vercel project, set the root directory to `src`.
- SSO protection: enabled for all except custom domains. Production aliases are public; the deployment URL requires Vercel Authentication.

## Known-good production rollback point

Do not delete or overwrite this deployment. It is a rollback candidate.

- Deployment ID: `dpl_AJmGEqJeva9MPJ7essU4RZcztxdH`
- Deployment URL: https://tempo-editorial-m7ne9hq4o-teetrance-5990.vercel.app (Vercel Authentication / SSO)
- Production aliases: https://tempo-editorial.vercel.app, https://tempo-editorial-teetrance-5990.vercel.app
- Inspector: https://vercel.com/teetrance-5990/tempo-editorial/AJmGEqJeva9MPJ7essU4RZcztxdH
- Created: 2026-11-27 06:18:05 PM MST (America/Denver)
- Ready: 2026-11-27 06:18:14 PM MST (America/Denver)

Previous production deployment (also a rollback candidate): `dpl_6MGaBZxPiHqavrdEC4v7YYiBC7Na`, created 2026-11-27 06:11:39 PM MST (America/Denver). Inspector: https://vercel.com/teetrance-5990/tempo-editorial/6MGaBZxPiHqavrdEC4v7YYiBC7Na

## Missing source files (MCP truncation)

`src/api/contact.js` was recovered from the Vercel Source tab on 2026-12-01 and verified by SHA-1 (`375c70ce4e2c733a7919e42d711b9eef2db4ed2d`).

`src/package-lock.json` was present on the production deployment but could not be saved byte-for-byte. Do not treat a regenerated `package-lock.json` as a substitute; a fresh `npm install --package-lock-only` produced a same-size lockfile with the same 1,500-byte prefix, but a different SHA-1 (`8c87723b4b64a414e3e55ea4927ce3acf54e2bbf`).

- `src/package-lock.json` `e35291b4a90cf4afc4d4b7532d7c1006ebbb107d` (estimated ~12,813 bytes)

The deployment file tree also listed a compiled lambda `out/api/contact`, which is build output and was not included.

## File manifest (SHA-1 = Vercel file uid)

- `src/vercel.json` `ba9c21d1fb70dd74a048b0b85d9530c382abde74`
- `src/package.json` `c86c61663a74b9a488d247b8a9dd730e940e970b`
- `src/package-lock.json` `e35291b4a90cf4afc4d4b7532d7c1006ebbb107d` **MISSING from this backup**
- `src/api/contact.js` `375c70ce4e2c733a7919e42d711b9eef2db4ed2d` recovered from the Vercel Source tab on 2026-12-01 and verified by SHA-1
- `src/public/index.html` `048e011580f6b5d25ab4956db2f176c87dfa977f`
- `src/public/styles.css` `d5d50da51b3a9be669117fbf4cd933489c139ad1`
- `src/public/tempo.js` `82f3c8fe059a2d51d36c7fa4d4614069de6b37fd`
- `src/public/inventory.js` `975a8090faca045cf9b2e75f9eb90b32b9f8ad6d`
- `src/public/financials.js` `bf962ec4237a6090706b9e071038b1aef8dacab0`
- `src/public/contact.js` `8013ad0decbdcac5bd7ae844c41e55a5da5d716a`
- `src/public/assets/instrument-serif.woff2` `24e6c99ca08b1e5acc92cf106c586f491ed15151`
- `src/public/assets/manrope.woff2` `498cf8247b4e46a62c6cb00057601c71d50eec34`
- `src/public/assets/space-grotesk.woff2` `c0781ea2f29013826dc1eb8db40f4d400d9df710`
- `src/public/assets/tempo-icon.png` `87ebe8905ce304eff471459e5943404ea6cd7120`
- `src/public/assets/tempo-product-walkthrough-poster.webp` `dd49df5c7d7299a95cee740c9c81ec130498f0b0`
- `src/public/assets/tempo-product-walkthrough.mp4` `4484f0241cc34276c9a5ba74f2c559d64cb28b8d`
- `src/public/assets/wave.webp` `0639a4a6b498bfa99aa5ef0fc83dee526eb12645`
- `src/public/assets/wordmark-dark.png` `af28a3b8e28d98135c8e609eec9dfd2ecb873195`
