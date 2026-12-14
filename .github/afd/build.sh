#!/usr/bin/env bash
set -euo pipefail

: "${DEPLOYMENT_ID:?}" "${BUILD_TOKEN:?}" "${CONTROL_URL:?}"

WORK_DIR="$(pwd)/work"
SOURCE_DIR="${WORK_DIR}/source"
PACKAGE_DIR="${WORK_DIR}/package"
ARTIFACT="${WORK_DIR}/artifact.tar.gz"
START_JSON="${WORK_DIR}/start.json"
API="${CONTROL_URL%/}/api/deploy/build/${DEPLOYMENT_ID}"
REPORTED=0

mkdir -p "$WORK_DIR"

report() {
  local ok=$1 error=${2:-} sha=${3:-}
  local body
  body="$(jq -n --argjson ok "$ok" --arg error "$error" --arg sha "$sha" \
    '{ok: $ok} + (if $error != "" then {error: ($error | .[0:2000])} else {} end) + (if $sha != "" then {artifactSha256: $sha} else {} end)')"
  curl -fsS --retry 3 -X POST "${API}/result" \
    -H "Authorization: Bearer ${BUILD_TOKEN}" \
    -H "Content-Type: application/json" \
    --data "$body" >/dev/null
  REPORTED=1
}

CURRENT_STEP="start"
on_exit() {
  local code=$?
  if (( code != 0 && REPORTED == 0 )); then
    report false "Build gagal di langkah: ${CURRENT_STEP} (kode ${code}). Lihat log GitHub Actions." || true
  fi
}
trap on_exit EXIT

echo "==> Ambil detail build"
curl -fsS --retry 3 -X POST "${API}/start" -H "Authorization: Bearer ${BUILD_TOKEN}" -o "$START_JSON"
REPO="$(jq -r .repo "$START_JSON")"
COMMIT_SHA="$(jq -r .commitSha "$START_JSON")"
CHECKOUT_TOKEN="$(jq -r .checkoutToken "$START_JSON")"
UPLOAD_URL="$(jq -r .uploadUrl "$START_JSON")"
echo "::add-mask::${CHECKOUT_TOKEN}"
echo "::add-mask::${UPLOAD_URL}"
jq -r '.env | to_entries[] | .value | split("\n")[] | select(length > 3)' "$START_JSON" | while IFS= read -r secret; do
  echo "::add-mask::${secret}"
done
echo "    repo ${REPO} @ ${COMMIT_SHA:0:7}"

CURRENT_STEP="checkout"
echo "==> Checkout"
git init -q "$SOURCE_DIR"
AUTH_HEADER="Authorization: basic $(printf 'x-access-token:%s' "$CHECKOUT_TOKEN" | base64 -w0)"
git -C "$SOURCE_DIR" -c http.extraHeader="$AUTH_HEADER" fetch -q --depth 1 "https://github.com/${REPO}.git" "$COMMIT_SHA"
git -C "$SOURCE_DIR" checkout -q FETCH_HEAD
cd "$SOURCE_DIR"

CURRENT_STEP="env"
jq -r '.env | to_entries[] | "\(.key)=\(.value | @json | gsub("\\$"; "\\$"))"' "$START_JSON" > .env.production.local

CURRENT_STEP="install"
echo "==> Install"
if [[ -f pnpm-lock.yaml ]]; then
  corepack enable
  pnpm install --frozen-lockfile
  BUILD=(pnpm run build)
elif [[ -f yarn.lock ]]; then
  corepack enable
  yarn install --immutable 2>/dev/null || yarn install --frozen-lockfile
  BUILD=(yarn run build)
elif [[ -f bun.lock || -f bun.lockb ]]; then
  npm install -g bun >/dev/null
  bun install --frozen-lockfile
  BUILD=(bun run build)
elif [[ -f package-lock.json ]]; then
  npm ci
  BUILD=(npm run build)
else
  report false "Tidak ada lockfile (pnpm-lock.yaml, package-lock.json, yarn.lock, bun.lock) di repo."
  exit 1
fi

CURRENT_STEP="build"
echo "==> Build"
NEXT_PRIVATE_STANDALONE=1 NEXT_TELEMETRY_DISABLED=1 "${BUILD[@]}"

CURRENT_STEP="package"
echo "==> Kemas standalone"
if [[ ! -f .next/standalone/server.js ]]; then
  report false "Build tidak menghasilkan .next/standalone/server.js. Cek apakah next.config mengatur output sendiri."
  exit 1
fi
mkdir -p "$PACKAGE_DIR"
cp -a .next/standalone/. "$PACKAGE_DIR/"
mkdir -p "$PACKAGE_DIR/.next"
cp -a .next/static "$PACKAGE_DIR/.next/static"
[[ -d public ]] && cp -a public "$PACKAGE_DIR/public"
find "$PACKAGE_DIR" -maxdepth 1 -name '.env*' -delete
tar -czf "$ARTIFACT" -C "$PACKAGE_DIR" .
SHA256="$(sha256sum "$ARTIFACT" | cut -d' ' -f1)"
echo "    $(du -h "$ARTIFACT" | cut -f1), sha256 ${SHA256:0:12}"

CURRENT_STEP="upload"
echo "==> Upload"
curl -fsS --retry 3 -X PUT "$UPLOAD_URL" \
  -H "Content-Type: application/gzip" \
  -H "x-upsert: true" \
  --data-binary "@${ARTIFACT}" >/dev/null

CURRENT_STEP="report"
report true "" "$SHA256"
echo "==> Selesai"
