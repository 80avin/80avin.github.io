#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SUBDIR="phaloni-gdgj-devfest"
SLIDES_DIR="$REPO_DIR/$SUBDIR"
BRANCH="gh-pages"
REMOTE="git@github.com:80avin/80avin.github.io.git"
PAGES_API="repos/80avin/80avin.github.io/pages"

cd "$SLIDES_DIR"
[ -x node_modules/.bin/slidev ] || bun install
./node_modules/.bin/slidev build --base "/$SUBDIR/" --router-mode hash --out dist

# Stage in a separate worktree so the current checkout (and its uncommitted work) is untouched.
STAGE="$(mktemp -d)"
cleanup() {
  git -C "$REPO_DIR" worktree remove --force "$STAGE" >/dev/null 2>&1 || rm -rf "$STAGE"
}
trap cleanup EXIT

git -C "$REPO_DIR" fetch "$REMOTE" "$BRANCH"
git -C "$REPO_DIR" worktree add --detach "$STAGE" "$(git -C "$REPO_DIR" rev-parse FETCH_HEAD)"

: > "$STAGE/.nojekyll"
cp "$REPO_DIR/scripts/index.html" "$STAGE/index.html"
rm -rf "$STAGE/$SUBDIR"
mkdir -p "$STAGE/$SUBDIR"
cp -a "$SLIDES_DIR/dist/." "$STAGE/$SUBDIR/"

git -C "$STAGE" add -A
if ! git -C "$STAGE" diff --cached --quiet; then
  git -C "$STAGE" commit -m "deploy: $SUBDIR slides"
fi
git -C "$STAGE" push "$REMOTE" "HEAD:refs/heads/$BRANCH"

if [ "$(gh api "$PAGES_API" --jq '.source.branch + ":" + .source.path' 2>/dev/null || true)" != "$BRANCH:/" ]; then
  gh api -X POST "$PAGES_API" -f "source[branch]=$BRANCH" -f 'source[path]=/' >/dev/null
fi

echo "https://80avin.github.io/$SUBDIR/"
