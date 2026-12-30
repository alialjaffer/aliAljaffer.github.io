#!/bin/sh
# Vendor the theme from the main branch of the branding repo (export/portfolio only).
# The icons and the colors of the web manifest are the site's own, so they stay.
set -eu
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
gh repo clone aliAljaffer/branding "$tmp/branding" -- --quiet --depth 1 --branch main --filter=blob:none --sparse
# The partial clone fetches export/portfolio lazily with plain git, so give this clone gh's credentials (GH_TOKEN in CI).
git -C "$tmp/branding" config credential.helper ''
git -C "$tmp/branding" config --add credential.helper '!gh auth git-credential'
git -C "$tmp/branding" sparse-checkout set export/portfolio
src="$tmp/branding/export/portfolio"
rm -rf src/brand public/brand
mkdir -p src/brand/fonts
cp "$src/brand.json" "$src/portfolio.css" src/brand/
cp "$src"/fonts/*.woff2 "$src"/fonts/OFL-*.txt src/brand/fonts/
mkdir -p src/brand/og
cp "$src"/og/* src/brand/og/
echo "brand vendored from branding main ($(git -C "$tmp/branding" rev-parse --short HEAD))"
