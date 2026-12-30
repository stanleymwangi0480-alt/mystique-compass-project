#!/usr/bin/env bash
# Publish the Mystique Compass app to the gh-pages branch (manual fallback).
#
# Use this only when Pages is *not* set to "GitHub Actions". With the
# deploy-pages workflow in .github/workflows/ the site ships automatically on
# every push to master and this script is unnecessary.
#
# Usage:
#   bash scripts/publish-gh-pages.sh            # base path = /<repo-name>/
#   BASE_PATH=/ bash scripts/publish-gh-pages.sh  # custom domain / user site
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

if [[ -z "${BASE_PATH:-}" ]]; then
  REPO_NAME="$(basename -s .git "$(git config --get remote.origin.url)")"
  BASE_PATH="/${REPO_NAME}/"
fi

echo "▸ Building with BASE_PATH=${BASE_PATH}"
PORT=4173 BASE_PATH="${BASE_PATH}" NODE_ENV=production \
  pnpm --filter @workspace/mystique run build

BUNDLE="artifacts/mystique/dist/public"
cp "${BUNDLE}/index.html" "${BUNDLE}/404.html"
touch "${BUNDLE}/.nojekyll"
rm -f "${BUNDLE}/_routes.json"

WORKTREE="$(mktemp -d)"
trap 'git worktree remove --force "$WORKTREE" 2>/dev/null || true; rm -rf "$WORKTREE"' EXIT

if git show-ref --verify --quiet refs/heads/gh-pages; then
  git worktree add --force "$WORKTREE" gh-pages
else
  git fetch origin gh-pages:gh-pages
  git worktree add --force "$WORKTREE" gh-pages
fi

# Replace the branch contents with the built site.
find "$WORKTREE" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a "${BUNDLE}/." "$WORKTREE/"

cd "$WORKTREE"
git add -A
if git diff --cached --quiet; then
  echo "▸ gh-pages already up to date"
  exit 0
fi
git commit -q -m "Publish Mystique Compass build $(date -u +%Y-%m-%dT%H:%MZ)"
git push origin gh-pages

echo "✓ Published to gh-pages. Pages will rebuild in a minute."
