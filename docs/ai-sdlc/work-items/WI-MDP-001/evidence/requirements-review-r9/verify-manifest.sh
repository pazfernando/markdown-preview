#!/bin/sh
# requirements-review-r9 evidence verification — reviewer-owned script.
# Recomputes SHA-256 of review inputs and reproduction artifacts, reproduces the
# forward/reverse r8<->r9 patch in a scratch dir OUTSIDE the checkout, and verifies
# the change record's preservation table. Read-only against the repository.
set -e
W=/home/pazfernando/projects/markdown-preview/docs/ai-sdlc/work-items/WI-MDP-001
SCRATCH=$(mktemp -d /tmp/mdp-r9-verify-XXXXXX)
trap 'rm -rf "$SCRATCH"' EXIT

echo "== input hashes on disk =="
sha256sum \
  "$W/requirements.md" \
  "$W/revisions/requirements-r8-sha256-d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245.md" \
  "$W/requirements-change-r9.md" \
  "$W/WORK_ITEM.md" \
  "$W/owner-decisions.md" \
  "$W/qa-report-r9.md" \
  "$W/security-review-implementation-r9.md" \
  /home/pazfernando/projects/markdown-preview/docs/ai-sdlc/PRODUCT_CONTEXT.md

echo "== extract embedded diff and hash =="
awk '/^```diff$/{f=1;next}/^```$/{f=0}f' "$W/requirements-change-r9.md" > "$SCRATCH/delta.patch"
sha256sum "$SCRATCH/delta.patch"

echo "== forward reproduction (r8 snapshot -> r9) =="
cp "$W/revisions/requirements-r8-sha256-d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245.md" "$SCRATCH/requirements.md"
patch --batch -p0 -d "$SCRATCH" -i delta.patch
sha256sum "$SCRATCH/requirements.md"

echo "== reverse reproduction (r9 -> r8, byte-identical check) =="
cp "$W/requirements.md" "$SCRATCH/requirements.md"
patch --batch -R -p0 -d "$SCRATCH" -i delta.patch
sha256sum "$SCRATCH/requirements.md"
cmp "$SCRATCH/requirements.md" "$W/revisions/requirements-r8-sha256-d71c3f4b49e7c1fe92fea73f849505b9845612a30d6897608957d3d3b6ed3245.md"
echo "reverse byte-identical to r8 snapshot: OK"

echo "== preservation table check (412 files) =="
grep -E '^\| `[^`]+` \| `[0-9a-f]{64}` \|$' "$W/requirements-change-r9.md" \
  | sed -E 's/^\| `([^`]+)` \| `([0-9a-f]{64})` \|$/\2  \1/' > "$SCRATCH/preserved.txt"
wc -l < "$SCRATCH/preserved.txt"
cd /home/pazfernando/projects/markdown-preview
ok=0; bad=0; missing=0
while read -r h f; do
  a=$(sha256sum "$f" 2>/dev/null | awk '{print $1}')
  if [ -z "$a" ]; then missing=$((missing+1))
  elif [ "$a" != "$h" ]; then bad=$((bad+1)); echo "MISMATCH: $f"
  else ok=$((ok+1)); fi
done < "$SCRATCH/preserved.txt"
echo "preservation: OK=$ok MISMATCH=$bad MISSING=$missing"
echo "== done =="
