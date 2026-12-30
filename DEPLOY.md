# Deploy — Mystique Compass (GitHub Pages)

The live app is a static Vite build served by GitHub Pages at
`https://<owner>.github.io/mystique-compass-project/`.

## Preferred: automatic (GitHub Actions)

`.github/workflows/deploy-pages.yml` builds `artifacts/mystique/dist/public` on
every push to `master` and publishes it with `actions/deploy-pages`.

One-time setup — **Settings → Pages → Build and deployment → Source:
"GitHub Actions"**. After that, merging to `master` deploys automatically; no
`gh-pages` pushes are needed.

The workflow sets:

| Env | Value |
| --- | --- |
| `PORT` | `4173` (only used to satisfy the Vite config, nothing listens) |
| `BASE_PATH` | `/<repo-name>/` — required for project Pages |

It also copies `index.html` to `404.html` (SPA deep-link fallback) and adds
`.nojekyll` so Vite's `assets/` folder is served as-is.

## Fallback: publish the `gh-pages` branch

If Pages is still set to "Deploy from a branch → gh-pages":

```bash
bash scripts/publish-gh-pages.sh              # base path /<repo-name>/
BASE_PATH=/ bash scripts/publish-gh-pages.sh  # custom domain or user site
```

The script builds the app, replaces the branch contents with the bundle, and
commits/pushes `gh-pages`.

## Root-domain hosts (Cloudflare Pages, workers.dev)

Use `BASE_PATH=/` when building; nothing else changes. The build is
base-path agnostic:

- Vite rewrites asset URLs in `index.html` from `BASE_PATH`.
- The service worker derives its base from its own registration scope, so
  `sw.js`, the manifest and the icon precache paths resolve correctly at both
  `/` and `/<repo>/`.
- `public/manifest.json` uses relative `start_url`/`scope`/icon paths.

## Verifying a build locally

```bash
PORT=4173 BASE_PATH=/mystique-compass-project/ pnpm --filter @workspace/mystique run build
# serve the parent folder so the subpath matches production:
ln -s "$PWD/artifacts/mystique/dist/public" /tmp/site/mystique-compass-project
cd /tmp/site && python3 -m http.server 8099
```

Then open `http://localhost:8099/mystique-compass-project/`.

## Cache behaviour after a deploy

`public/sw.js` uses a versioned shell cache (`mystique-compass-v29-western-codex`).
Hashed JS/CSS bundles are cache-first but their filenames change per build, and
navigations are network-first, so a normal refresh picks up a new release. Bump
`CACHE_NAME` (and the `mystique-app-shell` meta in `index.html`) whenever you
want existing installs to drop the old shell immediately.
