# Per-repo configuration
sdk_name := "campfire-typescript-sdk"
spec_file := "campfire.json"
upstream_file := "campfire.upstream.json"
spec_url := "https://api.meetcampfire.com/api/schema/?format=json"

# Show available commands
[group('ops')]
help:
    @just --list

# Install OpenJDK via Homebrew (macOS)
[group('ops')]
install-jdk:
    brew install openjdk

# Remove build output
clean:
    rm -rf dist

# Download Campfire's published spec, untouched, to campfire.upstream.json
fetch-spec:
    curl -fsSL -o {{ upstream_file }} "{{ spec_url }}"

# Apply our fixes (scripts/fix_spec.py) to the upstream spec, writing campfire.json
[private]
fix-spec:
    python3 scripts/fix_spec.py {{ upstream_file }} {{ spec_file }}

# Write campfire.patch: every change we make to Campfire's spec, as a patch they can apply
[private]
spec-diff:
    diff -u --label campfire.upstream.json --label campfire.json {{ upstream_file }} {{ spec_file }} > campfire.patch || [ $? -eq 1 ]

# Lint campfire.json with Speakeasy (brew install speakeasy-api/homebrew-tap/speakeasy)
[group('spec')]
lint-spec:
    speakeasy lint openapi --non-interactive --max-validation-warnings 0 --max-validation-errors 0 -s {{ spec_file }}

# Build the feedback zip we send Campfire (default: ~/Desktop)
[group('spec')]
feedback-package out_dir="":
    scripts/feedback_package.sh {{ out_dir }}

# Refresh from Campfire: download, fix, regenerate and compile
refresh: fetch-spec fix-spec spec-diff build

# Offline: every built request sets the Authorization header (also runs in CI).
check-auth:
    node scripts/check-auth.mjs

# Live, read-only, before a release: needs CAMPFIRE_API_KEY (the bare key).
[group('ops')]
smoke-live:
    node scripts/smoke-live.mjs

# Generate SDK from OpenAPI spec and compile TypeScript
build:
    #!/usr/bin/env bash
    set -euo pipefail
    if [ ! -f "{{ spec_file }}" ]; then
        echo "Error: {{ spec_file }} not found"
        exit 1
    fi
    echo "Generating {{ sdk_name }} from OpenAPI spec..."
    export PATH="/opt/homebrew/opt/openjdk/bin:$PATH"
    npx @openapitools/openapi-generator-cli generate \
        -i {{ spec_file }} \
        -g typescript-axios \
        -o . \
        --additional-properties=npmName={{ sdk_name }},modelPropertyNaming=camelCase,useSingleRequestParameter=true,importFileExtension=.js
    # The generator never deletes docs for models that no longer exist.
    comm -23 <(ls docs | sed 's#^#docs/#' | sort) <(grep '^docs/' .openapi-generator/FILES | sort) | xargs rm -f
    echo "Compiling TypeScript..."
    pnpm run build

# Compile TypeScript only (no regeneration): dist/ (CommonJS) and dist/esm (ES modules)
compile:
    pnpm run build
