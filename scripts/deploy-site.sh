#!/usr/bin/env bash
# Publishes dist/ to an S3 bucket. Usage: scripts/deploy-site.sh <bucket>
#
# The site is a single page, so S3 has no file at URLs like /contact-me and direct visits or
# refreshes fail. To fix that without a CloudFront rewrite, index.html is also uploaded under each
# path in src/content/routes.json. The content type is set because those names have no extension.
set -euo pipefail

bucket="${1:?Usage: scripts/deploy-site.sh <bucket>}"
cd "$(dirname "$0")/.."

routes=$(node -p 'require("./src/content/routes.json").routes.map((r) => r.path.slice(1)).filter(Boolean).join("\n")')

# Keep the live route pages during the sync; --delete would briefly remove them.
keep=()
for route in $routes; do keep+=(--exclude "$route"); done

aws s3 sync ./dist/ "s3://$bucket" --delete "${keep[@]}"

for route in $routes; do
  aws s3 cp ./dist/index.html "s3://$bucket/$route" --content-type "text/html"
done
