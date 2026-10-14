#!/bin/sh
# Header Authorization untuk MCP GitHub (dipanggil Claude Code via headersHelper di .mcp.json).
# Token diambil saat runtime dari login `gh` (keyring) — tidak pernah ditulis ke repo.
# Override: set GITHUB_MCP_TOKEN bila ingin memakai PAT yang punya akses org Coding-Skuy.
token="${GITHUB_MCP_TOKEN:-$(gh auth token 2>/dev/null)}"
if [ -z "$token" ]; then
  echo "github-mcp-headers: token kosong; jalankan 'gh auth login' atau set GITHUB_MCP_TOKEN" >&2
  exit 1
fi
printf '{"Authorization":"Bearer %s"}\n' "$token"
